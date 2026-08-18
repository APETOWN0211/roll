<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <div class="header-inner">
      <NuxtLink to="/" class="logo-link" aria-label="ROLL ON! 메인 페이지로 이동">
        <img
          src="/rollon-header-logo.svg"
          alt="ROLL ON! 로고"
          class="logo-image"
        />
      </NuxtLink>

      <nav class="nav" aria-label="메인 네비게이션">
        <ul class="nav-list">
          <li>
            <NuxtLink to="/about" class="nav-link">ABOUT</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/works" class="nav-link">WORKS</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/guestbook" class="nav-link">GUESTBOOK</NuxtLink>
          </li>
        </ul>
      </nav>

      <button class="menu-toggle" @click="openMenu" aria-label="메뉴 열기">
        MENU
      </button>
    </div>

    <Transition name="mobile-menu">
      <div v-if="isMenuOpen" class="mobile-menu" @click.self="closeMenu">
        <button class="close-button" @click="closeMenu" aria-label="메뉴 닫기">
          <span class="close-line close-line-1"></span>
          <span class="close-line close-line-2"></span>
        </button>

        <nav class="mobile-nav" aria-label="모바일 네비게이션">
          <ul class="mobile-nav-list">
            <li>
              <NuxtLink to="/about" class="mobile-nav-link" @click="closeMenu">
                ABOUT
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/works" class="mobile-nav-link" @click="closeMenu">
                WORKS
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/guestbook" class="mobile-nav-link" @click="closeMenu">
                GUESTBOOK
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const isMenuOpen = ref(false)
const isScrolled = ref(false)

const openMenu = () => {
  isMenuOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeMenu = () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
}

// Close menu on route change
const router = useRouter()
router.beforeEach(() => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
})

// Scroll state for transparent + backdrop blur header
const handleScroll = () => {
  isScrolled.value = window.scrollY > 24
}

// Handle browser back/forward + scroll listener
onMounted(() => {
  window.addEventListener('popstate', () => {
    isMenuOpen.value = false
    document.body.style.overflow = ''
  })
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--header-height);
  background-color: var(--color-header);
  display: flex;
  align-items: center;
  transition:
    background-color 0.3s ease,
    backdrop-filter 0.3s ease,
    -webkit-backdrop-filter 0.3s ease;
}

.header--scrolled {
  background-color: rgba(240, 231, 216, 0.78);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.header-inner {
  width: 100%;
  padding-left: var(--page-padding);
  padding-right: var(--page-padding);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-link {
  display: flex;
  align-items: center;
}

.logo-image {
  height: auto;
  width: auto;
  max-height: 48px;
}

.nav-list {
  display: flex;
  gap: 48px;
  align-items: center;
}

.nav-link {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-black);
  text-transform: uppercase;
  transition: opacity 0.2s ease;
}

.nav-link:hover {
  opacity: 0.6;
}

.menu-toggle {
  display: none;
  font-size: 24px;
  font-weight: 600;
  color: var(--color-black);
  text-transform: uppercase;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

/* ============================================
   Mobile Menu Overlay
   ============================================ */
.mobile-menu {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100dvh;
  z-index: 2000;
  background: var(--color-header);
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-button {
  position: absolute;
  top: 24px;
  right: 24px;
  width: 30px;
  height: 30px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-line {
  position: absolute;
  width: 26px;
  height: 2px;
  background-color: var(--color-black);
}

.close-line-1 {
  transform: rotate(45deg);
}

.close-line-2 {
  transform: rotate(-45deg);
}

.mobile-nav {
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-nav-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.mobile-nav-link {
  font-size: clamp(36px, 10vw, 48px);
  font-weight: 700;
  line-height: 1;
  color: var(--color-black);
  text-transform: uppercase;
  transition: opacity 0.2s ease;
}

.mobile-nav-link:hover {
  opacity: 0.6;
}

/* ============================================
   Menu Transition Animation
   ============================================ */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

/* ============================================
   Responsive Styles
   ============================================ */
@media (max-width: 900px) {
  .nav {
    display: none;
  }

  .menu-toggle {
    display: block;
  }
}

@media (max-width: 768px) {
  .header {
    height: var(--header-height);
  }

  .header-inner {
    padding-left: var(--page-padding);
    padding-right: var(--page-padding);
  }

  .logo-image {
    max-height: 36px;
  }

  .menu-toggle {
    font-size: 20px;
  }
}
</style>
