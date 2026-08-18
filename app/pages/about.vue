<template>
  <div class="page">
    <AppHeader />

    <main class="main">


      <section class="team-section" aria-label="졸업전시 팀 소개">
        <div class="team-inner">
          <h2 class="committee-title">크리에이티브 디자인과 2기 졸업전시위원회</h2>

          <div class="team-list">
            <div v-for="team in teams" :key="team.name" class="team-block">
              <h3 class="team-name">{{ team.name }}</h3>

              <div class="team-rows">
                <div class="team-row">
                  <span class="team-role">팀장</span>
                  <ul class="team-members">
                    <li class="team-member">{{ team.leader }}</li>
                  </ul>
                </div>

                <div v-if="team.members.length" class="team-row">
                  <span class="team-role">팀원</span>
                  <ul class="team-members">
                    <li
                      v-for="member in team.members"
                      :key="member"
                      class="team-member"
                    >
                      {{ member }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'ABOUT - ROLL ON! 서울디자인고등학교 크리에이티브 디자인과 2기 졸업전시'
})

interface Team {
  name: string
  leader: string
  members: string[]
}

const teams: Team[] = [
  {
    name: '졸업전시 기획팀',
    leader: '박지율',
    members: ['김현우', '이시은']
  },
  {
    name: '졸업전시 디자인팀',
    leader: '유하은',
    members: ['안채연', '한재현', '오수정', '남강호', '이윤영']
  },
  {
    name: '졸업전시 웹사이트 제작팀',
    leader: '이민형',
    members: ['이강']
  },
  {
    name: '졸업전시 공간팀',
    leader: '이예빈',
    members: ['천희준', '한재현', '장선혁']
  },
  {
    name: '졸업전시 총무팀',
    leader: '천희준',
    members: []
  },
  {
    name: '졸업전시 홍보팀',
    leader: '이윤영',
    members: []
  }
]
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

/* ============================================
   Team Section (text-only, no card UI)
   ============================================ */
.team-section {
  background-color: var(--color-bg);
  padding-left: var(--page-padding);
  padding-right: var(--page-padding);
  padding-top: 120px;
  padding-bottom: 120px;
}

.team-inner {
  width: 100%;
  text-align: center;
}

.committee-title {
  display: block;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 700;
  color: var(--color-black);
  margin: 0 auto 80px;
  padding-top: 24px;
  line-height: 1.25;
  letter-spacing: -0.01em;
  text-align: center;
}

.team-list {
  display: flex;
  flex-direction: column;
  gap: 80px;
  align-items: center;
}

.team-block {
  width: 100%;
  max-width: 720px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
}

.team-name {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-black);
  margin: 0 0 24px;
  line-height: 1.3;
  text-align: center;
}

.team-rows {
  display: inline-flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;
  margin: 0 auto;
}

.team-row {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  column-gap: 28px;
  align-items: baseline;
  justify-content: center;
}

.team-role {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-black);
  line-height: 1.5;
}

.team-members {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 40px;
  margin: 0;
  padding: 0;
  list-style: none;
  min-width: 0;
}

.team-member {
  font-size: 16px;
  font-weight: 400;
  color: var(--color-black);
  line-height: 1.5;
  white-space: nowrap;
}

/* ============================================
   Team Section - Mobile
   ============================================ */
@media (max-width: 768px) {
  .team-section {
    padding-left: var(--page-padding);
    padding-right: var(--page-padding);
    padding-top: 48px;
    padding-bottom: 80px;
  }

  .committee-title {
    padding-top: 0;
    margin-bottom: 56px;
  }

  .team-list {
    gap: 48px;
  }

  .team-name {
    font-size: 20px;
    margin-bottom: 20px;
    text-align: center;
  }

  .team-block {
    text-align: left;
  }

  .team-row {
    display: block;
  }

  .team-role {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
  }

  .team-members {
    gap: 12px 24px;
  }

  .team-member {
    font-size: 15px;
  }
}
</style>
