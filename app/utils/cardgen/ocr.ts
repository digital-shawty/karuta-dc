// Reading a card's code when its frame is not in the library.
//
// This is the fallback behind frames.ts, and it should be rare: almost every
// card uses a known frame, where the plate position is already recorded. A
// brand new frame has no entry, so the text itself is found instead.
//
// Tesseract is six megabytes or so, which would be a silly thing to make
// everyone download for a path most cards never take, so it is pulled in on
// first use and kept for the rest of the session.
//
// The box that comes back is shaped like a real plate rather than hugging the
// letters, so a card masked this way sits alongside the others without
// looking like the odd one out.

import { PLATE_SHAPE } from './frames'
import { CARD, type Rect } from './types'

/** How much of the card, top and bottom, is searched for text. */
const BAND = 0.18
/** Text is small; recognising it goes better enlarged. */
const ZOOM = 4
/**
 * Least room left either side of the text, in card pixels.
 * On real cards the bar runs 10 to 20 past its text, and a reading often
 * drops the first or last letter, so this is generous on purpose.
 */
const PAD_X = 14
const PAD_Y = 4
/** Text on a plate is this tall and this long, in card pixels. */
const MIN_TEXT_H = 4
const MAX_TEXT_H = 22
const MIN_TEXT_W = 18
const MAX_TEXT_W = 90
/** Mean luma under a plate's text. The same limit a frame match is held to. */
const PLATE_DARK = 110
/** Pieces of one text sit within this many card pixels of each other. */
const JOIN_X = 8
const JOIN_Y = 5
/** For blanking what is not a bar: how dark, how far around, how much of it. */
const BAR_LUMA = 70
const BAR_REACH = 14
const BAR_SHARE = 0.45

/** What each end looks like once anything but letters and digits is dropped. */
const CODE = /^[A-Z0-9]{5,8}$/i
const NUMBERS = /^\d{4,9}$/

interface Box { x0: number, y0: number, x1: number, y1: number }
interface Word { text: string, bbox: Box }
interface Page { blocks: { paragraphs: { lines: { words: Word[] }[] }[] }[] | null }

type Worker = {
  recognize: (image: unknown, options: object, output: { blocks: boolean }) => Promise<{ data: Page }>
}

let pending: Promise<Worker> | undefined

async function worker(): Promise<Worker> {
  pending ??= (async () => {
    const tesseract = await import('tesseract.js')
    const made = await tesseract.createWorker('eng')
    await made.setParameters({
      // Sparse text. The band holds art as well as the plate, and reading it
      // as the single line a plate is comes back with nothing.
      tessedit_pageseg_mode: '11' as never,
    })
    return made as unknown as Worker
  })()
  return pending
}

/**
 * One end of the card, enlarged and inverted, with its own luma alongside.
 *
 * `barsOnly` blanks every pixel without a dark bar around it. The two
 * pictures suit different frames, and neither reads every card on its own.
 */
function band(img: CanvasImageSource, top: boolean, barsOnly: boolean) {
  const bandH = Math.round(CARD.h * BAND)
  const canvas = document.createElement('canvas')
  const w = canvas.width = CARD.w * ZOOM
  const h = canvas.height = bandH * ZOOM

  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return undefined

  // Over white, so the transparent margin does not read as a dark bar. The
  // whole card is drawn and the band left showing, so any size of card works.
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, 0, top ? 0 : (bandH - CARD.h) * ZOOM, w, CARD.h * ZOOM)

  const frame = ctx.getImageData(0, 0, w, h)
  const d = frame.data
  const luma = new Float32Array(w * h)
  for (let i = 0; i < luma.length; i++) {
    luma[i] = 0.299 * d[i * 4]! + 0.587 * d[i * 4 + 1]! + 0.114 * d[i * 4 + 2]!
  }

  // Plates are light text on a dark bar; Tesseract expects the opposite.
  const reach = BAR_REACH * ZOOM
  const dark = new Uint32Array(w + 1)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) dark[x + 1] = dark[x]! + (luma[y * w + x]! < BAR_LUMA ? 1 : 0)
    for (let x = 0; x < w; x++) {
      const from = Math.max(0, x - reach)
      const to = Math.min(w, x + reach)
      const blank = barsOnly && dark[to]! - dark[from]! < (to - from) * BAR_SHARE
      const at = (y * w + x) * 4
      d[at] = d[at + 1] = d[at + 2] = blank ? 255 : 255 - luma[y * w + x]!
    }
  }
  ctx.putImageData(frame, 0, 0)
  return { canvas, luma }
}

/** Whether a word is plate-sized text sitting on a dark bar. */
function onPlate({ bbox }: Word, luma: Float32Array): boolean {
  const height = (bbox.y1 - bbox.y0) / ZOOM
  if (height < MIN_TEXT_H || height > MAX_TEXT_H) return false

  let total = 0
  let n = 0
  for (let y = bbox.y0; y < bbox.y1; y++) {
    for (let x = bbox.x0; x < bbox.x1; x++) {
      total += luma[y * CARD.w * ZOOM + x]!
      n++
    }
  }
  return n > 0 && total / n < PLATE_DARK
}

/** Put back together a text that was read in pieces. */
function joined(words: Word[]): Word[] {
  const out: Word[] = []
  for (const word of [...words].sort((a, b) => a.bbox.x0 - b.bbox.x0)) {
    const b = word.bbox
    const last = out.find(({ bbox: a }) =>
      b.x0 - a.x1 <= JOIN_X * ZOOM
      && Math.abs((a.y0 + a.y1) - (b.y0 + b.y1)) / 2 <= JOIN_Y * ZOOM)
    if (!last) {
      out.push({ text: word.text, bbox: { ...b } })
      continue
    }
    last.text += word.text
    last.bbox = {
      x0: Math.min(last.bbox.x0, b.x0),
      y0: Math.min(last.bbox.y0, b.y0),
      x1: Math.max(last.bbox.x1, b.x1),
      y1: Math.max(last.bbox.y1, b.y1),
    }
  }
  return out
}

/** Grow a text box into something plate-shaped, in card space. */
function asPlate({ bbox }: Word, top: boolean): Rect {
  const textW = (bbox.x1 - bbox.x0) / ZOOM
  const textH = (bbox.y1 - bbox.y0) / ZOOM
  // Never smaller than a real plate, however little of the text was read.
  const w = Math.max(textW + PAD_X * 2, CARD.w * PLATE_SHAPE.width)
  const h = Math.max(textH + PAD_Y * 2, CARD.h * PLATE_SHAPE.height)
  const cx = (bbox.x0 + bbox.x1) / 2 / ZOOM
  const cy = (bbox.y0 + bbox.y1) / 2 / ZOOM + (top ? 0 : CARD.h - Math.round(CARD.h * BAND))

  return {
    x: Math.max(0, Math.min(cx - w / 2, CARD.w - w)),
    y: Math.max(0, Math.min(cy - h / 2, CARD.h - h)),
    w,
    h,
  }
}

/**
 * Find the code and the edition numbers by reading them.
 * Either may come back missing, in which case the caller keeps whatever box
 * it already had for that end of the card.
 *
 * Tesseract's own confidence is not consulted: it leans on a dictionary, and
 * scores a perfectly read code at zero for not being a word.
 */
export async function readPlates(img: CanvasImageSource): Promise<{ top?: Rect, bottom?: Rect }> {
  const out: { top?: Rect, bottom?: Rect } = {}
  const engine = await worker()

  for (const top of [true, false]) {
    let best: { length: number, word: Word } | undefined

    for (const barsOnly of [false, true]) {
      const read = band(img, top, barsOnly)
      if (!read) continue

      // Positions only come back when blocks are asked for; the default is text.
      const { data } = await engine.recognize(read.canvas, {}, { blocks: true })
      const words = (data.blocks ?? [])
        .flatMap(block => block.paragraphs)
        .flatMap(paragraph => paragraph.lines)
        .flatMap(line => line.words)
        .filter(word => /[a-z0-9]/i.test(word.text) && onPlate(word, read.luma))

      for (const word of joined(words)) {
        const text = word.text.replace(/[^a-z0-9]/gi, '')
        const width = (word.bbox.x1 - word.bbox.x0) / ZOOM
        if (!(top ? CODE : NUMBERS).test(text) || width < MIN_TEXT_W || width > MAX_TEXT_W) continue
        if (!best || text.length > best.length) best = { length: text.length, word }
      }
    }

    if (best) out[top ? 'top' : 'bottom'] = asPlate(best.word, top)
  }

  return out
}
