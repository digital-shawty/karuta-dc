// The colours that mark who owns a card.
//
// Colours belong to owners, not cards: they are held by `ownerKey`, so every
// card with the same name shows the same one, and no two owners share.

/** The picker's grid, row by row as it is drawn. */
export const OWNER_COLORS: readonly (readonly string[])[] = [
  ['#000000', '#434343', '#666666', '#999999', '#b7b7b7', '#cccccc', '#d9d9d9', '#efefef', '#f3f3f3', '#ffffff'],
  ['#980000', '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#4a86e8', '#0000ff', '#9900ff', '#ff00ff'],
  ['#e6b8af', '#f4cccc', '#fce5cd', '#fff2cc', '#d9ead3', '#d0e0e3', '#c9daf8', '#cfe2f3', '#d9d2e9', '#ead1dc'],
  ['#dd7e6b', '#ea9999', '#f9cb9c', '#ffe599', '#b6d7a8', '#a2c4c9', '#a4c2f4', '#9fc5e8', '#b4a7d6', '#d5a6bd'],
  ['#cc4125', '#e06666', '#f6b26b', '#ffd966', '#93c47d', '#76a5af', '#6d9eeb', '#6fa8dc', '#8e7cc3', '#c27ba0'],
  ['#a61c00', '#cc0000', '#e69138', '#f1c232', '#6aa84f', '#45818e', '#3c78d8', '#3d85c6', '#674ea7', '#a64d79'],
  ['#85200c', '#990000', '#b45f06', '#bf9000', '#38761d', '#134f5c', '#1155cc', '#0b5394', '#351c75', '#741b47'],
  ['#5b0f00', '#660000', '#783f04', '#7f6000', '#274e13', '#0c343d', '#1c4587', '#073763', '#20124d', '#4c1130'],
]

/**
 * The order colours are handed out in: right to left, top to bottom, except
 * that the greys come last. They sit first in the grid, but the first few are
 * near enough the same white to be useless as small dots.
 */
export const OWNER_COLOR_ORDER: readonly string[] = [
  ...OWNER_COLORS.slice(1), OWNER_COLORS[0]!,
].flatMap(row => row.slice().reverse())

/**
 * Who has which colour once a card's owner has gone from `from` to `to`.
 *
 * `live` is every owner still on a card. Anyone else gives their colour up. A
 * new name takes over the colour of the one it replaced, if nobody else has
 * that name, so the colour holds still while a name is being typed. Otherwise
 * it gets the next free one, or none once the grid runs out.
 */
export function settleColors(
  colors: Readonly<Record<string, string>>,
  live: ReadonlySet<string>,
  from = '',
  to = '',
): Record<string, string> {
  const kept: Record<string, string> = Object.fromEntries(
    Object.entries(colors).filter(([key]) => live.has(key)))
  if (!to || Object.hasOwn(kept, to)) return kept

  const taken = new Set(Object.values(kept))
  const carried = !live.has(from) && Object.hasOwn(colors, from) ? colors[from] : undefined
  const color = carried && !taken.has(carried)
    ? carried
    : OWNER_COLOR_ORDER.find(option => !taken.has(option))
  if (color) kept[to] = color
  return kept
}
