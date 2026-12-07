<script setup>
import { ref, computed, watch } from 'vue'
import SpriteAnimation from './SpriteAnimation.vue'
import { shaker, glass, sceneScale } from '../data/animations'

const props = defineProps({
  scrolling: { type: Boolean, default: false },
  atBottom: { type: Boolean, default: false },
})

const pouring = ref(false)     // il versamento e' partito (poi va avanti da solo)
const pourBack = ref(false)    // lo shaker ha finito di versare e sta tornando indietro
const shakerDone = ref(false)  // l'animazione dello shaker e' finita
const glassDone = ref(false)   // l'animazione del bicchiere e' finita
const finished = computed(() => shakerDone.value && glassDone.value)

// Fine pagina raggiunta: parte il versamento, indipendente dallo scroll.
watch(() => props.atBottom, (bottom) => {
  if (bottom && !pouring.value) pouring.value = true
  if (!bottom && finished.value) reset() // risalendo dopo la fine si ricomincia
})
// Se l'utente era gia' risalito mentre versava, si azzera appena finisce tutto.
watch(finished, (done) => { if (done && !props.atBottom) reset() })

function reset() {
  pouring.value = false
  pourBack.value = false
  shakerDone.value = false
  glassDone.value = false
}

const state = computed(() => {
  if (pouring.value) return pourBack.value ? 'pourBack' : 'pour'
  return props.scrolling ? 'shake' : 'float'
})

function onShakerFinished() {
  if (state.value === 'pour') pourBack.value = true       // finito di versare: torna indietro
  else if (state.value === 'pourBack') shakerDone.value = true // fermo: aspetta il bicchiere
}
const place = (a) => ({ right: (a.right ?? 0) + 'px', bottom: (a.bottom ?? 0) + 'px', zIndex: a.z ?? 1 })
</script>

<template>
  <div class="scene" :style="{ '--s': sceneScale }" aria-hidden="true">
    <!-- Bicchiere: compare solo durante il versamento -->
    <div v-if="pouring" class="layer" :style="place(glass)">
      <SpriteAnimation v-bind="glass" @finished="glassDone = true" />
    </div>

    <!-- Shaker: :key riavvia la sprite quando cambia stato -->
    <div class="layer" :style="place(shaker[state])">
      <SpriteAnimation
        :key="state"
        v-bind="shaker[state]"
        @finished="onShakerFinished"
      />
    </div>
  </div>
</template>

<style scoped>
.scene {
  position: fixed; right: max(.5rem, env(safe-area-inset-right)); bottom: 6vh;
  width: 0; height: 0; pointer-events: none; z-index: 10;
  transform-origin: bottom right;
  transform: scale(var(--s, 1));
}
.layer { position: absolute; }
@media (max-width: 600px) { .scene { transform: scale(calc(var(--s, 1) * .7)); } }
</style>
