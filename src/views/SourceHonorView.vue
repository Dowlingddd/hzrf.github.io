<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SimplePagination from '../components/SimplePagination.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { honorPage } from '../data/pageContent'
import { siteName } from '../data/site'

type HonorResponse = {
  data: Array<{
    Id: number
    Title: string
    ImageUrl: string
    CategoryId: string
    CreateTime: string
  }>
}

const route = useRoute()
const router = useRouter()
const honors = ref<HonorResponse['data']>([])

const activeCategory = computed(() => {
  const value = route.query.category
  return typeof value === 'string' && value ? value : 'all'
})

const page = computed(() => {
  const value = Number(route.query.page || 1)
  return Number.isFinite(value) && value > 0 ? value : 1
})

const pageSize = 8

const filtered = computed(() => {
  if (activeCategory.value === 'all') {
    return honors.value
  }

  return honors.value.filter((item) => item.CategoryId === activeCategory.value)
})

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))

const pagedItems = computed(() => {
  const start = (page.value - 1) * pageSize
  return filtered.value.slice(start, start + pageSize)
})

async function loadHonors() {
  const response = await fetch('/data/honors.json', { cache: 'no-cache' })
  const data = (await response.json()) as HonorResponse
  honors.value = data.data
}

function updateQuery(next: { category?: string; page?: number }) {
  const query: Record<string, string> = {}
  const category = next.category ?? activeCategory.value
  const targetPage = next.page ?? page.value

  if (category !== 'all') {
    query.category = category
  }

  if (targetPage > 1) {
    query.page = String(targetPage)
  }

  router.push({ path: '/ryjx', query })
}

onMounted(() => {
  document.title = `${siteName} - ${honorPage.hero.title}`
  void loadHonors()
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="honorPage.hero.title" :description="honorPage.hero.description" :image="honorPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-honor__top">
        <SubNavTabs :items="honorPage.subNav || []" />
        <BreadcrumbTrail :items="honorPage.breadcrumbs" :current="honorPage.currentLabel" />
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="honorPage.sectionHeading.eyebrow"
          :title="honorPage.sectionHeading.title"
          :description="honorPage.sectionHeading.description"
        />

        <div class="source-honor__filters">
          <button
            v-for="item in honorPage.categories"
            :key="item.id"
            type="button"
            class="source-honor__filter"
            :class="{ 'is-active': item.id === activeCategory }"
            @click="updateQuery({ category: item.id, page: 1 })"
          >
            {{ item.label }}
          </button>
        </div>

        <div class="source-honor__grid">
          <article v-for="item in pagedItems" :key="item.Id" class="source-honor__card">
            <img :src="`/voolga${item.ImageUrl}`" :alt="item.Title" />
            <div>
              <h3>{{ item.Title }}</h3>
              <p>{{ item.CreateTime }}</p>
            </div>
          </article>
        </div>

        <SimplePagination :page="page" :total-pages="totalPages" @change="(value) => updateQuery({ page: value })" />
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-honor__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-honor__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}

.source-honor__filter {
  padding: 12px 18px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 999px;
}

.source-honor__filter.is-active {
  color: var(--site-accent-strong);
  background: rgba(194, 38, 47, 0.06);
  border-color: rgba(194, 38, 47, 0.18);
}

.source-honor__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}

.source-honor__card {
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
}

.source-honor__card img {
  width: 100%;
  aspect-ratio: 4 / 4;
  object-fit: cover;
}

.source-honor__card div {
  padding: 18px;
}

.source-honor__card h3,
.source-honor__card p {
  margin: 0;
}

.source-honor__card h3 {
  color: var(--site-text-strong);
  line-height: 1.6;
}

.source-honor__card p {
  margin-top: 10px;
  color: var(--site-text);
  font-size: 13px;
}

@media (max-width: 1100px) {
  .source-honor__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .source-honor__grid {
    grid-template-columns: 1fr;
  }
}
</style>
