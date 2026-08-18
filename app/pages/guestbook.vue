<template>
  <div class="page">
    <AppHeader />

    <main class="main">
      <section class="page-hero">
        <div class="page-hero-inner">
          <h1 class="page-title">GUESTBOOK</h1>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'GUESTBOOK - ROLL ON! 서울디자인고등학교 크리에이티브 디자인과 2기 졸업전시'
})
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  padding-top: var(--header-height);
}

.page-hero {
  min-height: calc(100vh - var(--header-height) - 230px);
  background-color: var(--color-bg);
  padding-left: var(--page-padding);
  padding-right: var(--page-padding);
  display: flex;
  align-items: center;
}

.page-hero-inner {
  width: 100%;
}

.page-title {
  font-size: 64px;
  font-weight: 700;
  color: var(--color-black);
  text-transform: uppercase;
}

@media (max-width: 768px) {
  .page-hero {
    padding-left: var(--page-padding);
    padding-right: var(--page-padding);
    min-height: calc(100svh - var(--header-height) - 200px);
  }

  .page-title {
    font-size: 40px;
  }
}
</style>
