<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { newsDetailPage } from '../data/pageContent'
import { homeLeadNews, newsArticles, siteName } from '../data/site'

const route = useRoute()

const articleIndex = computed(() => newsArticles.findIndex((item) => item.id === String(route.params.id)))
const article = computed(() => (articleIndex.value >= 0 ? newsArticles[articleIndex.value] : null))

const prevArticle = computed(() => (articleIndex.value < newsArticles.length - 1 ? newsArticles[articleIndex.value + 1] : null))
const nextArticle = computed(() => (articleIndex.value > 0 ? newsArticles[articleIndex.value - 1] : null))

onMounted(() => {
  document.title = `${siteName} - 资讯详情`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="newsDetailPage.hero.title" :description="newsDetailPage.hero.description" :image="newsDetailPage.hero.image || homeLeadNews[0].image" />

    <section class="site-section">
      <div class="site-container source-news-detail__top">
        <SubNavTabs :items="newsDetailPage.subNav || []" />
        <BreadcrumbTrail :items="newsDetailPage.breadcrumbs" :current="article?.title || newsDetailPage.currentLabel" />
      </div>

      <article v-if="article" class="site-container source-news-detail__article">
        <header class="source-news-detail__header">
          <h1>{{ article.title }}</h1>
          <p>{{ article.date }}</p>
        </header>

        <div class="source-news-detail__content">
          <p v-for="paragraph in article.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </div>

        <footer class="source-news-detail__pager">
          <RouterLink v-if="prevArticle" :to="prevArticle.to">
            上一篇：{{ prevArticle.title }}
          </RouterLink>
          <RouterLink v-if="nextArticle" :to="nextArticle.to">
            下一篇：{{ nextArticle.title }}
          </RouterLink>
          <RouterLink to="/zxdt" class="site-button site-button-solid">返回列表</RouterLink>
        </footer>
      </article>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-news-detail__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-news-detail__article {
  padding: 36px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-news-detail__header {
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--site-border);
}

.source-news-detail__header h1 {
  margin: 0 0 10px;
  color: var(--site-text-strong);
  font-size: clamp(30px, 3vw, 44px);
  line-height: 1.25;
}

.source-news-detail__header p {
  margin: 0;
  color: var(--site-accent);
}

.source-news-detail__content {
  color: var(--site-text);
  line-height: 1.9;
}

.source-news-detail__pager {
  display: grid;
  gap: 14px;
  margin-top: 36px;
  padding-top: 24px;
  border-top: 1px solid var(--site-border);
}

.source-news-detail__pager a {
  color: var(--site-accent-strong);
  text-decoration: none;
}
</style>
