<template>
  <header class="header">
    <div class="header-inner">
      <a href="/" class="logo-link" aria-label="ROLL ON! 메인 페이지로 이동">
        <img
          src="/rollon-header-logo.svg"
          alt="ROLL ON! 로고"
          class="logo-image"
        />
      </a>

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
    </div>
  </header>
</template>

<script setup lang="ts">
// Header component - no props needed for this design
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

/* ============================================
   Responsive Styles
   ============================================ */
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

  .nav-list {
    gap: 24px;
  }

  .nav-link {
    font-size: 16px;
  }
}
</style>
