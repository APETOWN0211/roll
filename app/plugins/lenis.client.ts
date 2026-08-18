import Lenis from 'lenis'

let lenisInstance: Lenis | null = null
let rafId: number | null = null

export default defineNuxtPlugin((nuxtApp) => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    return
  }

  // Initialize Lenis with smooth but immediate feel
  lenisInstance = new Lenis({
    duration: 1.0,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
  })

  // RAF loop
  function raf(time: number) {
    lenisInstance?.raf(time)
    rafId = requestAnimationFrame(raf)
  }

  rafId = requestAnimationFrame(raf)

  // Handle route changes - scroll to top on navigation
  const router = useRouter()
  router.afterEach(() => {
    lenisInstance?.scrollTo(0, { immediate: true })
  })

  // Cleanup on app unmount
  nuxtApp.hook('app:beforeUnmount', () => {
    cleanupLenis()
  })

  // Cleanup on window unload
  window.addEventListener('beforeunload', cleanupLenis)

  // Provide lenis instance
  return {
    provide: {
      lenis: lenisInstance,
    },
  }
})

function cleanupLenis() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (lenisInstance) {
    lenisInstance.destroy()
    lenisInstance = null
  }
}
