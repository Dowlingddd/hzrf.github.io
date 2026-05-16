<script setup lang="ts">
import { onMounted, ref } from 'vue'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { joinPage } from '../data/pageContent'
import { siteName } from '../data/site'

const activeBenefitIndex = ref(0)
const showVideo = ref(false)

onMounted(() => {
  document.title = `${siteName} - ${joinPage.currentLabel}`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="joinPage.hero.title" :description="joinPage.hero.description" :image="joinPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-join__top">
        <SubNavTabs :items="joinPage.subNav || []" />
        <BreadcrumbTrail :items="joinPage.breadcrumbs" :current="joinPage.currentLabel" />
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="joinPage.conceptHeading.eyebrow"
          :title="joinPage.conceptHeading.title"
          :description="joinPage.conceptHeading.description"
        />

        <div class="source-join__concept-grid">
          <article v-for="card in joinPage.conceptCards" :key="card.title" class="source-join__concept-card">
            <img :src="card.icon" :alt="card.title" />
            <h3>{{ card.title }}</h3>
            <p>{{ card.description }}</p>
          </article>
        </div>
      </div>

      <div class="site-container source-join__culture">
        <div class="source-join__culture-main">
          <SectionHeading
            :eyebrow="joinPage.cultureHeading.eyebrow"
            :title="joinPage.cultureHeading.title"
            :description="joinPage.cultureHeading.description"
          />
          <h3>{{ joinPage.cultureTitle }}</h3>
          <p>{{ joinPage.cultureDescription }}</p>

          <div class="source-join__benefits">
            <article
              v-for="(benefit, index) in joinPage.benefits"
              :key="benefit.title"
              class="source-join__benefit"
              :class="{ 'is-open': activeBenefitIndex === index }"
            >
              <button type="button" class="source-join__benefit-head" @click="activeBenefitIndex = activeBenefitIndex === index ? -1 : index">
                <span class="source-join__benefit-title">
                  <img :src="benefit.icon" :alt="benefit.title" />
                  {{ benefit.title }}
                </span>
                <span>{{ activeBenefitIndex === index ? '收起' : '展开' }}</span>
              </button>

              <ul v-if="activeBenefitIndex === index" class="source-join__benefit-list">
                <li v-for="point in benefit.points" :key="point">{{ point }}</li>
              </ul>
            </article>
          </div>
        </div>

        <div class="source-join__video-card">
          <button v-if="!showVideo" type="button" class="source-join__video-cover" @click="showVideo = true">
            <img :src="joinPage.videoCover" :alt="joinPage.cultureTitle" />
            <span class="source-join__play">播放视频</span>
          </button>
          <video v-else class="source-join__video" :src="joinPage.videoSrc" controls autoplay loop playsinline />
        </div>
      </div>

      <div class="site-container">
        <div class="source-join__cta" :style="{ backgroundImage: `url(${joinPage.cta.background})` }">
          <h3><strong>{{ joinPage.cta.titleStrong }}</strong><span>{{ joinPage.cta.titleLight }}</span></h3>
          <a class="site-button site-button-solid" :href="joinPage.cta.actionLink" target="_blank" rel="noreferrer">
            {{ joinPage.cta.actionLabel }}
          </a>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-join__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-join__concept-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 64px;
}

.source-join__concept-card {
  display: grid;
  gap: 14px;
  padding: 28px 24px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
}

.source-join__concept-card img {
  width: 56px;
  height: 56px;
  object-fit: contain;
}

.source-join__concept-card h3,
.source-join__concept-card p,
.source-join__culture-main h3,
.source-join__culture-main p {
  margin: 0;
}

.source-join__concept-card h3,
.source-join__culture-main h3 {
  color: var(--site-text-strong);
}

.source-join__concept-card p,
.source-join__culture-main p {
  color: var(--site-text);
  line-height: 1.8;
}

.source-join__culture {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 480px);
  gap: 28px;
  align-items: start;
  margin-bottom: 64px;
}

.source-join__culture-main {
  display: grid;
  gap: 18px;
}

.source-join__benefits {
  display: grid;
  gap: 14px;
}

.source-join__benefit {
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
}

.source-join__benefit-head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px;
  background: transparent;
  border: 0;
}

.source-join__benefit-title {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--site-text-strong);
  font-weight: 600;
}

.source-join__benefit-title img {
  width: 24px;
  height: 24px;
}

.source-join__benefit-list {
  margin: 0;
  padding: 0 24px 24px 46px;
  color: var(--site-text);
  line-height: 1.8;
}

.source-join__benefit-list li + li {
  margin-top: 10px;
}

.source-join__video-card {
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-join__video-cover {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  background: #000;
  border: 0;
}

.source-join__video-cover img,
.source-join__video {
  width: 100%;
  display: block;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.source-join__play {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 14px 22px;
  color: #fff;
  background: rgba(0, 0, 0, 0.48);
  border-radius: 999px;
}

.source-join__cta {
  min-height: 280px;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 24px;
  padding: 48px;
  background-position: center;
  background-size: cover;
  border-radius: 32px;
  overflow: hidden;
}

.source-join__cta h3 {
  display: grid;
  gap: 8px;
  margin: 0;
  color: #fff;
  font-size: clamp(34px, 4vw, 56px);
}

.source-join__cta h3 strong,
.source-join__cta h3 span {
  font-weight: 700;
}

@media (max-width: 1100px) {
  .source-join__concept-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .source-join__culture {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .source-join__concept-grid {
    grid-template-columns: 1fr;
  }

  .source-join__cta {
    padding: 36px 24px;
  }
}
</style>
