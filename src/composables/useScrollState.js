import { ref, onMounted, onBeforeUnmount } from 'vue'

// progress : 0 (inizio pagina) -> 1 (fondo pagina)
// scrolling: true mentre l'utente scorre, torna false dopo `idleMs` di quiete
// atBottom : true quando si e' arrivati in fondo (a meno di `bottomPx` pixel)
export function useScrollState({ idleMs = 140, bottomPx = 24 } = {}) {
  const progress = ref(0)
  const scrolling = ref(false)
  const atBottom = ref(false)
  let timer

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    atBottom.value = max > 0 && window.scrollY >= max - bottomPx
    scrolling.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (scrolling.value = false), idleMs)
  }

  onMounted(() => {
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    scrolling.value = false
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
    clearTimeout(timer)
  })

  return { progress, scrolling, atBottom }
}
