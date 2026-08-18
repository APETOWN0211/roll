<template>
  <div class="page">
    <AppHeader />

    <main class="main">
      <h1>준비중1</h1>
      <!-- Hero Section -->
      <section class="hero-dice" aria-label="메인 비주얼" />
      <!-- About Section -->
      <section id="about" class="about-section" aria-label="전시 소개">
        <div class="about-inner">
          <div class="about-grid">
            <!-- Poster (reordered via CSS for mobile) -->
            <div class="about-poster">
              <img
                src="/poster.png"
                alt="졸업전시 포스터"
                class="poster-image"
              />
            </div>

            <!-- Text Content -->
            <div class="about-content">
              <img
                src="/rollon-logo.svg"
                alt="ROLL ON! 로고"
                class="main-logo"
              />

              <h2 class="exhibition-title">
                제 2회 크리에이티브 디자인과<br />
                졸업전시
              </h2>

              <div class="description-wrapper">
                <p class="description-korean">
                  우리는 저마다 다른 눈금과 방향을 가진 채, 하나의 판 위에 놓여 있다.
                  멈추고, 돌아가고, 다시 나아가는 순간들이 쌓여 지금의 장면이 만들어졌다.
                  그러나 이곳은 도착점이 아니라, 다음 움직임을 기다리는 자리다.
                  주사위가 다시 굴러가듯, 우리의 가능성 또한 새로운 방향을 향해 이어진다.
                </p>

                <p class="description-english">
                  We stand on the same board, each moving in a different direction. Every pause, turn, and step has shaped this moment.
                  Yet this is not the end, but a space waiting for the next move.
                  Like a rolling dice, our possibilities continue forward.
                </p>
              </div>

              <div class="view-works-button-wrapper">
                <NuxtLink to="/works" class="view-works-button">
                  졸업작품 보러가기
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Information Section -->
      <section id="information" class="information-section" aria-label="전시 정보">
        <div class="information-inner">
          <div class="information-grid">
            <!-- Left Column - Info -->
            <div class="information-content">
              <h2 class="information-title">운영 안내</h2>

              <div class="info-group">
                <p class="info-label">일시</p>
                <p class="info-value">2026.10.20 - 10.22</p>
              </div>

              <div class="info-group">
                <p class="info-label">위치</p>
                <p class="info-value">서울특별시 마포구 백범로 139</p>
              </div>
            </div>

            <!-- Right Column - Map -->
            <div class="information-map">
              <iframe
                :src="googleMapEmbedUrl"
                title="서울디자인고등학교 위치"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
                class="map-iframe"
              />
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
// Google Maps Embed URL
// Get this URL from Google Maps: Search location → Share → Embed a map
// Copy the 'src' value from the iframe embed code
const googleMapEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357c98a39534135d%3A0xc7f6452f223ecde8!2z7ISc7Jq47Yq567OE7IucIOuniO2PrOq1rCDrsLHrspTroZwgMTM5!5e0!3m2!1sko!2skr!4v1787057334822!5m2!1sko!2skr'

useHead({
  title: 'ROLL ON! - 서울디자인고등학교 크리에이티브 디자인과 2기 졸업전시'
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

/* ============================================
   Hero Dice Section
   ============================================ */
.hero-dice {
  height: var(--hero-height);
  background-color: var(--color-bg);
  padding-left: var(--page-padding);
  padding-right: var(--page-padding);
  overflow: hidden;
}

/* ============================================
   About Section
   ============================================ */
.about-section {
  height: var(--hero-height);
  background-color: var(--color-bg);
  padding-left: var(--page-padding);
  padding-right: var(--page-padding);
}

.about-inner {
  height: 100%;
  display: flex;
  align-items: center;
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 553px;
  grid-template-areas: "text poster";
  gap: 80px;
  width: 100%;
  align-items: center;
}

.about-content {
  display: flex;
  flex-direction: column;
  grid-area: text;
}

.main-logo {
  width: 380px;
  height: auto;
}

.exhibition-title {
  font-size: 40px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-black);
  margin-top: 48px;
  margin-bottom: 48px;
}

.description-wrapper {
  max-width: 720px;
}

.description-korean {
  font-size: 24px;
  font-weight: 400;
  line-height: 1.65;
  color: var(--color-black);
  margin-bottom: 48px;
  word-break: keep-all;
  overflow-wrap: break-word;
}

.description-english {
  font-size: 24px;
  font-weight: 400;
  line-height: 1.55;
  color: var(--color-black);
  margin-bottom: 28px;
  word-break: keep-all;
  overflow-wrap: break-word;
}

.view-works-button {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  justify-content: center;
  padding: 10px;
  margin: 0;
  border-radius: 8px;
  background-color: var(--color-black);
  color: var(--color-white);
  font-size: 24px;
  font-weight: 700;
  transition: opacity 0.2s ease;
}

.view-works-button:hover {
  opacity: 0.8;
}

.about-poster {
  display: flex;
  justify-content: flex-end;
  grid-area: poster;
}

.poster-image {
  width: 553px;
  height: 782px;
  object-fit: cover;
}

/* ============================================
   Information Section
   ============================================ */
.information-section {
  background-color: var(--color-bg);
  padding-left: var(--page-padding);
  padding-right: var(--page-padding);
  padding-top: 120px;
  padding-bottom: 120px;
}

.information-inner {
  display: flex;
  align-items: flex-start;
}

.information-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  width: 100%;
  align-items: start;
}

.information-content {
  display: flex;
  flex-direction: column;
}

.information-title {
  font-size: 40px;
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: 64px;
}

.info-group {
  margin-bottom: 48px;
}

.info-group:last-child {
  margin-bottom: 0;
}

.info-label {
  font-size: 24px;
  font-weight: 500;
  color: var(--color-black);
  margin-bottom: 16px;
}

.info-value {
  font-size: 28px;
  font-weight: 400;
  color: var(--color-black);
}

.information-map {
  display: flex;
  justify-content: flex-end;
  overflow: hidden;
}

.map-iframe {
  display: block;
  width: 520px;
  height: 340px;
  max-width: 100%;
  border: 0;
}

/* ============================================
   Responsive Styles
   ============================================ */
@media (max-width: 1024px) {
  .about-grid {
    grid-template-columns: 1fr 1fr;
    gap: 48px;
  }

  .poster-image {
    width: 100%;
    height: auto;
    aspect-ratio: 553 / 782;
  }
}

@media (max-width: 900px) {
  .about-grid {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  /* Reset grid areas for mobile flex order */
  .about-content,
  .about-poster {
    grid-area: auto;
  }

  /* Poster - reorder to appear first on mobile */
  .about-poster {
    order: 1;
  }

  /* Text content - reorder to appear second on mobile */
  .about-content {
    order: 2;
    margin-top: 32px;
  }

  .main-logo {
    display: block;
    margin-left: auto;
    margin-right: auto;
    width: 240px;
    max-width: 65vw;
    height: auto;
  }

  .about-content {
    align-items: stretch;
  }

  .description-wrapper {
    text-align: left;
  }

  .view-works-button-wrapper {
    display: flex;
    justify-content: center;
  }

  .poster-image {
    width: 100%;
    max-width: 400px;
    height: auto;
    display: block;
    margin-left: auto;
    margin-right: auto;
  }
}

@media (max-width: 768px) {
  .hero-dice {
    height: 100svh;
    min-height: 500px;
  }

  .about-section {
    height: auto;
    padding-top: 80px;
    padding-bottom: 80px;
  }

  .about-inner {
    align-items: flex-start;
  }

  .main-logo {
    width: 280px;
  }

  .exhibition-title {
    font-size: 28px;
    margin-top: 36px;
    margin-bottom: 32px;
  }

  .description-korean,
  .description-english {
    font-size: 18px;
    margin-bottom: 32px;
  }

  .view-works-button {
    font-size: 18px;
    padding: 10px;
  }

  .information-section {
    padding-top: 80px;
    padding-bottom: 80px;
  }

  .information-grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .information-map {
    justify-content: center;
  }

  .information-title {
    font-size: 28px;
    margin-bottom: 40px;
  }

  .info-label {
    font-size: 18px;
  }

  .info-value {
    font-size: 20px;
  }
}
</style>
