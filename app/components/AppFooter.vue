<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="exhibition-info">
          <p class="exhibition-title">
            서울디자인고등학교 크리에이티브 디자인과<br />
            <strong>2기 졸업전시</strong>
          </p>
          <p class="exhibition-title-en">
            Seoul Design Highschool Creative Design<br />
            <strong>2nd Graduation Exhibition</strong>
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          Copyright 2026 Seoul Design Highschool. all rights reserved.
        </p>
        <div class="symbol-wrapper">
          <img
            src="/footer-symbol.svg"
            alt="ROLL ON! 심볼"
            class="symbol-image"
          />
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Footer component - no props needed for this design
</script>

<style scoped>
.footer {
  height: 230px;
  background-color: var(--color-footer);
  padding-left: var(--page-padding);
  padding-right: var(--page-padding);
}

.footer-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.footer-top {
  padding-top: 40px;
}

.exhibition-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.exhibition-title {
  font-size: 20px;
  font-weight: 500;
  color: var(--color-black);
}

.exhibition-title strong {
  font-weight: 600;
}

.exhibition-title-en {
  font-size: 20px;
  font-weight: 500;
  color: var(--color-black);
}

.exhibition-title-en strong {
  font-weight: 600;
}

.footer-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-bottom: 32px;
}

.copyright {
  font-size: 16px;
  font-weight: 500;
  color: var(--color-black);
}

.symbol-wrapper {
  display: flex;
  align-items: center;
}

.symbol-image {
  width: 45px;
  height: 45px;
}

/* ============================================
   Responsive Styles
   ============================================ */
@media (max-width: 900px) {
  .footer {
    height: auto;
    padding-top: 32px;
    padding-bottom: 24px;
  }

  .footer-inner {
    height: auto;
    gap: 40px;
  }

  .footer-top {
    padding-top: 0;
  }

  .exhibition-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .exhibition-title,
  .exhibition-title-en {
    font-size: 14px;
    line-height: 1.5;
  }

  .footer-bottom {
    display: block;
    padding-bottom: 0;
  }

  .copyright {
    font-size: 12px;
  }

  .symbol-wrapper {
    display: none;
  }
}
</style>
