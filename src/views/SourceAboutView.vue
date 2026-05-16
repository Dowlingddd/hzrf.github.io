<script setup lang="ts">
import { onMounted, ref } from 'vue'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { aboutPage } from '../data/pageContent'
import { siteName } from '../data/site'

const activeTimelineIndex = ref(aboutPage.timeline.length - 1)

onMounted(() => {
  document.title = `${siteName} - ${aboutPage.currentLabel}`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="aboutPage.hero.title" :description="aboutPage.hero.description" :image="aboutPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-about__top">
        <SubNavTabs :items="aboutPage.subNav || []" />
        <BreadcrumbTrail :items="aboutPage.breadcrumbs" :current="aboutPage.currentLabel" />
      </div>

      <div class="site-container source-about__profile">
        <div>
          <SectionHeading
            :eyebrow="aboutPage.profileHeading.eyebrow"
            :title="aboutPage.profileHeading.title"
            :description="aboutPage.profileHeading.description"
          />
          <div class="source-about__paragraphs">
            <p v-for="paragraph in aboutPage.profileParagraphs" :key="paragraph">{{ paragraph }}</p>
          </div>
        </div>
        <div class="source-about__profile-image">
          <img :src="aboutPage.profileImage" :alt="aboutPage.profileHeading.title" />
        </div>
      </div>

      <div class="site-container source-about__timeline-wrap">
        <SectionHeading
          :eyebrow="aboutPage.timelineHeading.eyebrow"
          :title="aboutPage.timelineHeading.title"
          :description="aboutPage.timelineHeading.description"
        />

        <div class="source-about__timeline">
          <div class="source-about__timeline-panel">
            <span class="source-about__timeline-year">{{ aboutPage.timeline[activeTimelineIndex]?.year }}</span>
            <p>{{ aboutPage.timeline[activeTimelineIndex]?.summary }}</p>
          </div>

          <div class="source-about__timeline-nav">
            <button
              v-for="(item, index) in aboutPage.timeline"
              :key="item.year"
              type="button"
              class="source-about__timeline-btn"
              :class="{ 'is-active': index === activeTimelineIndex }"
              @click="activeTimelineIndex = index"
            >
              {{ item.year }}
            </button>
          </div>
        </div>
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="aboutPage.networkHeading.eyebrow"
          :title="aboutPage.networkHeading.title"
          :description="aboutPage.networkHeading.description"
        />

        <div class="source-about__network">
          <article v-for="card in aboutPage.networkCards" :key="`${card.year}-${card.title}`" class="source-about__card">
            <img :src="card.image" :alt="card.title" />
            <div>
              <span>{{ card.year }}</span>
              <h3>{{ card.title }}</h3>
              <p>{{ card.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-about__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-about__profile {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(320px, 520px);
  gap: 32px;
  align-items: center;
  margin-bottom: 64px;
}

.source-about__paragraphs {
  display: grid;
  gap: 16px;
}

.source-about__paragraphs p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.9;
}

.source-about__profile-image img {
  width: 100%;
  display: block;
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-about__timeline-wrap {
  margin-bottom: 64px;
}

.source-about__timeline {
  padding: 32px;
  background: linear-gradient(135deg, #1f2535, #3a4359);
  border-radius: 28px;
  color: #fff;
}

.source-about__timeline-panel {
  min-height: 220px;
  display: grid;
  align-content: start;
  gap: 14px;
}

.source-about__timeline-year {
  font-size: clamp(44px, 5vw, 88px);
  line-height: 1;
  font-weight: 700;
}

.source-about__timeline-panel p {
  margin: 0;
  max-width: 720px;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.9;
}

.source-about__timeline-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.source-about__timeline-btn {
  min-width: 88px;
  padding: 12px 16px;
  color: rgba(255, 255, 255, 0.78);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
}

.source-about__timeline-btn.is-active {
  color: #fff;
  background: var(--site-accent);
  border-color: var(--site-accent);
}

.source-about__network {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.source-about__card {
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
}

.source-about__card img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.source-about__card div {
  display: grid;
  gap: 10px;
  padding: 24px;
}

.source-about__card span {
  color: var(--site-accent);
  font-size: 13px;
}

.source-about__card h3,
.source-about__card p {
  margin: 0;
}

.source-about__card h3 {
  color: var(--site-text-strong);
}

.source-about__card p {
  color: var(--site-text);
  line-height: 1.8;
}

@media (max-width: 960px) {
  .source-about__profile,
  .source-about__network {
    grid-template-columns: 1fr;
  }
}
</style>
