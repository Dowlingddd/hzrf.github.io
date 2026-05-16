<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SimplePagination from '../components/SimplePagination.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { newsListPage } from '../data/pageContent'
import { homeLeadNews, newsArticles, siteName } from '../data/site'

const route = useRoute()
const router = useRouter()

const currentPage = computed(() => {
  const page = Number(route.params.page || 1)
  return Number.isFinite(page) && page > 0 ? page : 1
})

const pageSize = 6
const totalPages = computed(() => Math.max(1, Math.ceil(newsArticles.length / pageSize)))
const pagedItems = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return newsArticles.slice(start, start + pageSize)
})

function changePage(page: number) {
  router.push(page === 1 ? '/zxdt' : `/zxdt/list/${page}`)
}

onMounted(() => {
  document.title = `${siteName} - 资讯动态`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="newsListPage.hero.title" :description="newsListPage.hero.description" :image="newsListPage.hero.image || homeLeadNews[0].image" />

    <section class="site-section">
      <div class="site-container source-news__top">
        <SubNavTabs :items="newsListPage.subNav || []" />
        <BreadcrumbTrail :items="newsListPage.breadcrumbs" :current="newsListPage.currentLabel" />
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="newsListPage.sectionHeading.eyebrow"
          :title="newsListPage.sectionHeading.title"
          :description="newsListPage.sectionHeading.description"
        />

        <div class="source-news__featured">
          <RouterLink v-for="item in homeLeadNews" :key="item.to" :to="item.to" class="source-news__lead-card">
            <img :src="item.image" :alt="item.title" />
            <div>
              <span>{{ item.date }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.excerpt }}</p>
            </div>
          </RouterLink>
        </div>

        <div class="source-news__list">
          <RouterLink v-for="item in pagedItems" :key="item.to" :to="item.to" class="source-news__item">
            <time>{{ item.date }}</time>
            <h3>{{ item.title }}</h3>
            <p>{{ item.excerpt }}</p>
            <span>查看详情</span>
          </RouterLink>
        </div>

        <SimplePagination :page="currentPage" :total-pages="totalPages" @change="changePage" />
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-news__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-news__featured {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-bottom: 28px;
}

.source-news__lead-card,
.source-news__item {
  color: inherit;
  text-decoration: none;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
  overflow: hidden;
}

.source-news__lead-card img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.source-news__lead-card div {
  padding: 24px;
}

.source-news__lead-card span,
.source-news__item time {
  color: var(--site-accent);
  font-size: 13px;
}

.source-news__lead-card h3,
.source-news__item h3 {
  margin: 12px 0;
  color: var(--site-text-strong);
  line-height: 1.45;
}

.source-news__list {
  display: grid;
  gap: 18px;
}

.source-news__item {
  display: grid;
  gap: 10px;
  padding: 24px 28px;
}

.source-news__item p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.8;
}

.source-news__item span {
  color: var(--site-accent-strong);
  font-weight: 600;
}

@media (max-width: 768px) {
  .source-news__featured {
    grid-template-columns: 1fr;
  }
}
</style>
