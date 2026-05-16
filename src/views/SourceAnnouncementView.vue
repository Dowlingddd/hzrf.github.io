<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SimplePagination from '../components/SimplePagination.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { announcementPage } from '../data/pageContent'
import { siteName } from '../data/site'

type AnnouncementItem = {
  Id: number
  Title: string
  CreateTime: string
  FileUrl?: string
}

type AnnouncementResponse = {
  categories: Array<{ id: number; label: string }>
  data: Record<string, { data: AnnouncementItem[] }>
}

const route = useRoute()
const router = useRouter()
const dataset = ref<AnnouncementResponse | null>(null)

const activeCategory = computed(() => {
  const value = Number(route.query.category || 97)
  return Number.isFinite(value) ? value : 97
})

const page = computed(() => {
  const value = Number(route.query.page || 1)
  return Number.isFinite(value) && value > 0 ? value : 1
})

const pageSize = 10

const categories = computed(() => dataset.value?.categories || [])
const currentItems = computed(() => dataset.value?.data[String(activeCategory.value)]?.data || [])
const totalPages = computed(() => Math.max(1, Math.ceil(currentItems.value.length / pageSize)))
const pagedItems = computed(() => {
  const start = (page.value - 1) * pageSize
  return currentItems.value.slice(start, start + pageSize)
})

async function loadAnnouncements() {
  const response = await fetch('/data/announcements.json', { cache: 'no-cache' })
  dataset.value = (await response.json()) as AnnouncementResponse
}

function fileUrl(value?: string) {
  if (!value) {
    return '#'
  }

  return value.startsWith('http') ? value : `/voolga${value}`
}

function updateQuery(next: { category?: number; page?: number }) {
  const query: Record<string, string> = {}
  const category = next.category ?? activeCategory.value
  const targetPage = next.page ?? page.value

  if (category !== 97) {
    query.category = String(category)
  }

  if (targetPage > 1) {
    query.page = String(targetPage)
  }

  router.push({ path: '/gsgg', query })
}

onMounted(() => {
  document.title = `${siteName} - ${announcementPage.hero.title}`
  void loadAnnouncements()
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="announcementPage.hero.title" :description="announcementPage.hero.description" :image="announcementPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-announcement__top">
        <SubNavTabs :items="announcementPage.subNav || []" />
        <BreadcrumbTrail :items="announcementPage.breadcrumbs" :current="announcementPage.currentLabel" />
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="announcementPage.sectionHeading.eyebrow"
          :title="announcementPage.sectionHeading.title"
          :description="announcementPage.sectionHeading.description"
        />

        <div class="source-announcement__filters">
          <button
            v-for="item in categories"
            :key="item.id"
            type="button"
            class="source-announcement__filter"
            :class="{ 'is-active': item.id === activeCategory }"
            @click="updateQuery({ category: item.id, page: 1 })"
          >
            {{ item.label }}
          </button>
        </div>

        <div class="source-announcement__table">
          <header>
            <span v-for="label in announcementPage.tableHeaders" :key="label">{{ label }}</span>
          </header>

          <a v-for="item in pagedItems" :key="item.Id" :href="fileUrl(item.FileUrl)" target="_blank" rel="noreferrer">
            <span>{{ item.Title }}</span>
            <span>{{ categories.find((entry) => entry.id === activeCategory)?.label }}</span>
            <span>{{ item.CreateTime.slice(0, 10) }}</span>
            <span>{{ item.FileUrl ? announcementPage.actionLabels.download : announcementPage.actionLabels.view }}</span>
          </a>
        </div>

        <SimplePagination :page="page" :total-pages="totalPages" @change="(value) => updateQuery({ page: value })" />
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-announcement__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-announcement__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}

.source-announcement__filter {
  padding: 12px 18px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 999px;
}

.source-announcement__filter.is-active {
  color: var(--site-accent-strong);
  background: rgba(194, 38, 47, 0.06);
  border-color: rgba(194, 38, 47, 0.18);
}

.source-announcement__table {
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
}

.source-announcement__table header,
.source-announcement__table a {
  display: grid;
  grid-template-columns: minmax(0, 1.8fr) 120px 160px 100px;
  gap: 16px;
  padding: 18px 24px;
}

.source-announcement__table header {
  color: var(--site-text-strong);
  font-weight: 600;
  background: #f7f8fb;
}

.source-announcement__table a {
  color: inherit;
  text-decoration: none;
  border-top: 1px solid var(--site-border);
}

.source-announcement__table a span:last-child {
  color: var(--site-accent-strong);
  font-weight: 600;
}

@media (max-width: 768px) {
  .source-announcement__table header,
  .source-announcement__table a {
    grid-template-columns: 1fr;
  }
}
</style>
