<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import { legalPages } from '../data/pageContent'
import { siteName } from '../data/site'

const route = useRoute()

const page = computed(() => legalPages[route.path as '/wzsm' | '/yssm'] ?? legalPages['/wzsm'])

watchEffect(() => {
  document.title = `${siteName} - ${page.value.currentLabel}`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="page.hero.title" :description="page.hero.description" :image="page.hero.image" />

    <section class="site-section">
      <div class="site-container source-legal__top">
        <BreadcrumbTrail :items="page.breadcrumbs" :current="page.currentLabel" />
      </div>

      <div class="site-container source-legal__body">
        <SectionHeading
          :eyebrow="page.sectionHeading.eyebrow"
          :title="page.sectionHeading.title"
          :description="page.sectionHeading.description"
        />

        <div class="source-legal__content">
          <p v-for="paragraph in page.bodyParagraphs" :key="paragraph">{{ paragraph }}</p>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-legal__top {
  margin-bottom: 28px;
}

.source-legal__body {
  padding: 32px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-legal__content p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.9;
}
</style>
