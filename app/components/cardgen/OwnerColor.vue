<script setup>
// The square beside an owner's name, and the grid of colours it opens.
//
// Picking changes the owner's colour, so every card of theirs follows. A
// colour another owner has is crossed out and cannot be picked.

import { OWNER_COLORS } from '../../utils/cardgen/owners'

const props = defineProps({
  card: { type: Object, required: true },
})

const gen = useCardgen()
const open = ref(false)
const root = ref(null)
const square = ref(null)
const panel = ref(null)

const color = computed(() => gen.ownerColor(props.card))
const named = computed(() => Boolean(gen.ownerOf(props.card).trim()))
const holders = computed(() => gen.colorHolders(props.card))

// Without a name there is nobody to give a colour to.
watch(named, (yes) => { if (!yes) open.value = false })

async function toggle() {
  open.value = !open.value
  if (!open.value) return
  await nextTick()
  panel.value?.scrollIntoView({ block: 'nearest' })
}

function pick(option) {
  gen.setOwnerColor(props.card, option)
  close()
}

function close() {
  open.value = false
  square.value?.focus()
}

function onOutside(event) {
  if (!root.value?.contains(event.target)) open.value = false
}

/** Black or white, whichever shows up on the colour. */
function inkOn(hex) {
  const [r, g, b] = [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 > 140 ? '#000000' : '#ffffff'
}

function labelFor(option) {
  if (option === color.value) return `${option}, selected`
  const holder = holders.value[option]
  return holder ? `${option}, used by ${holder}` : option
}

onMounted(() => document.addEventListener('pointerdown', onOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside))
</script>

<template>
  <div ref="root" class="relative flex shrink-0" @keydown.esc="open && close()">
    <button
      ref="square"
      type="button"
      :disabled="!named"
      aria-label="Owner color"
      :aria-expanded="open"
      :title="named ? 'Change this owner\'s color' : 'Type an owner to give them a color'"
      class="size-9 rounded-md border-2 border-line transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
      :class="named ? 'hover:border-ink' : 'cursor-not-allowed border-dashed'"
      :style="{ backgroundColor: color }"
      @click="toggle"
    />

    <div
      v-if="open"
      ref="panel"
      role="group"
      aria-label="Owner colors"
      class="absolute right-0 top-full z-30 mt-1.5 grid w-max scroll-m-4 grid-cols-10 gap-1 rounded-lg border border-line bg-surface p-2 shadow-lg"
    >
      <template v-for="(row, r) in OWNER_COLORS" :key="r">
        <button
          v-for="option in row"
          :key="option"
          type="button"
          :disabled="Boolean(holders[option])"
          :aria-label="labelFor(option)"
          :aria-pressed="option === color"
          :title="holders[option] && `Used by ${holders[option]}`"
          class="grid size-6 place-items-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
          :class="[
            // The first two rows stand apart from the shades below.
            r < 2 && 'mb-1.5',
            option === color && 'outline-2 outline-ink',
            holders[option] ? 'cursor-not-allowed opacity-30' : 'hover:outline-2 hover:outline-ink',
          ]"
          :style="{ backgroundColor: option, color: inkOn(option) }"
          @click="pick(option)"
        >
          <svg
            v-if="option === color || holders[option]"
            viewBox="0 0 16 16"
            class="size-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path :d="option === color ? 'M3 8.5l3.5 3.5L13 4.5' : 'M3 3l10 10M13 3L3 13'" />
          </svg>
        </button>
      </template>
    </div>
  </div>
</template>
