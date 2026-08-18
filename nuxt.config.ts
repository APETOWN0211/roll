// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'ROLL ON! - 서울디자인고등학교 크리에이티브 디자인과 2기 졸업전시',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '제2회 크리에이티브 디자인과 졸업전시 ROLL ON!' }
      ]
    }
  }
})
