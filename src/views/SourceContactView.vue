<script setup lang="ts">
import { onMounted } from 'vue'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { contactPage } from '../data/pageContent'
import { siteName } from '../data/site'

onMounted(() => {
  document.title = `${siteName} - ${contactPage.currentLabel}`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="contactPage.hero.title" :description="contactPage.hero.description" :image="contactPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-contact__top">
        <SubNavTabs :items="contactPage.subNav || []" />
        <BreadcrumbTrail :items="contactPage.breadcrumbs" :current="contactPage.currentLabel" />
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="contactPage.sectionHeading.eyebrow"
          :title="contactPage.sectionHeading.title"
          :description="contactPage.sectionHeading.description"
        />

        <section class="source-contact__panel">
          <h3>{{ contactPage.officeTitle }}</h3>
          <div class="source-contact__grid">
            <article v-for="card in contactPage.cards" :key="card.label" class="source-contact__card">
              <img :src="card.icon" :alt="card.label" />
              <span>{{ card.label }}</span>
              <strong>{{ card.value }}</strong>
            </article>
          </div>
        </section>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-contact__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-contact__panel {
  padding: 32px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-contact__panel h3 {
  margin: 0 0 28px;
  color: var(--site-text-strong);
  text-align: center;
  font-size: clamp(28px, 3vw, 40px);
}

.source-contact__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.source-contact__card {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 28px 24px;
  background: #f7f8fb;
  border-radius: 24px;
}

.source-contact__card img {
  width: 56px;
  height: 56px;
  object-fit: contain;
}

.source-contact__card span {
  color: var(--site-text);
}

.source-contact__card strong {
  color: var(--site-text-strong);
  font-size: 26px;
  text-align: center;
}

@media (max-width: 768px) {
  .source-contact__grid {
    grid-template-columns: 1fr;
  }
}
</style>
