<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { researchTeamPage, transparentFactoryPage } from '../data/pageContent'
import { siteName } from '../data/site'

const route = useRoute()

const page = computed(() => (route.path === '/yftd74766' ? transparentFactoryPage : researchTeamPage))

watchEffect(() => {
  document.title = `${siteName} - ${page.value.currentLabel}`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="page.hero.title" :description="page.hero.description" :image="page.hero.image" />

    <section class="site-section">
      <div class="site-container source-showcase__top">
        <SubNavTabs :items="page.subNav || []" />
        <BreadcrumbTrail :items="page.breadcrumbs" :current="page.currentLabel" />
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="page.sectionHeading.eyebrow"
          :title="page.sectionHeading.title"
          :description="page.sectionHeading.description"
        />

        <div class="source-showcase__list">
          <article v-for="card in page.cards" :key="card.title" class="source-showcase__card">
            <div class="source-showcase__media">
              <img :src="card.image" :alt="card.title" />
              <h3>{{ card.title }}</h3>
            </div>

            <div class="source-showcase__body">
              <div class="source-showcase__metric">
                <span>{{ card.metric.label }}</span>
                <strong>{{ card.metric.value }}</strong>
              </div>

              <ul>
                <li v-for="point in card.points" :key="point">{{ point }}</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-showcase__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-showcase__list {
  display: grid;
  gap: 24px;
}

.source-showcase__card {
  display: grid;
  grid-template-columns: minmax(320px, 480px) minmax(0, 1fr);
  gap: 28px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-showcase__media {
  position: relative;
}

.source-showcase__media img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.source-showcase__media h3 {
  position: absolute;
  left: 24px;
  bottom: 24px;
  right: 24px;
  margin: 0;
  color: #fff;
  font-size: clamp(24px, 3vw, 34px);
  line-height: 1.3;
}

.source-showcase__body {
  display: grid;
  gap: 18px;
  padding: 28px 28px 28px 0;
}

.source-showcase__metric {
  display: grid;
  gap: 8px;
}

.source-showcase__metric span {
  color: var(--site-text);
}

.source-showcase__metric strong {
  color: var(--site-text-strong);
  font-size: clamp(26px, 3vw, 42px);
}

.source-showcase__body ul {
  margin: 0;
  padding-left: 18px;
  color: var(--site-text);
  line-height: 1.9;
}

.source-showcase__body li + li {
  margin-top: 10px;
}

@media (max-width: 960px) {
  .source-showcase__card {
    grid-template-columns: 1fr;
  }

  .source-showcase__body {
    padding: 0 24px 24px;
  }

  .source-showcase__media img {
    aspect-ratio: 16 / 10;
  }
}
</style>
