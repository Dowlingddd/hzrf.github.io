<script setup lang="ts">
import { onMounted } from 'vue'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { dealerPage } from '../data/pageContent'
import { siteName } from '../data/site'

onMounted(() => {
  document.title = `${siteName} - ${dealerPage.currentLabel}`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="dealerPage.hero.title" :description="dealerPage.hero.description" :image="dealerPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-dealer__top">
        <SubNavTabs :items="dealerPage.subNav || []" />
        <BreadcrumbTrail :items="dealerPage.breadcrumbs" :current="dealerPage.currentLabel" />
      </div>

      <div class="site-container source-dealer__body">
        <SectionHeading
          :eyebrow="dealerPage.sectionHeading.eyebrow"
          :title="dealerPage.sectionHeading.title"
          :description="dealerPage.sectionHeading.description"
        />

        <div class="source-dealer__content">
          <h3 v-if="dealerPage.bodyTitle">{{ dealerPage.bodyTitle }}</h3>
          <p v-for="paragraph in dealerPage.bodyParagraphs" :key="paragraph">{{ paragraph }}</p>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-dealer__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-dealer__body {
  padding: 32px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-dealer__content {
  display: grid;
  gap: 14px;
}

.source-dealer__content h3,
.source-dealer__content p {
  margin: 0;
}

.source-dealer__content h3 {
  color: var(--site-text-strong);
  font-size: clamp(28px, 3vw, 40px);
}

.source-dealer__content p {
  color: var(--site-text);
  line-height: 1.9;
}
</style>
