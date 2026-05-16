<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import { productDetailPage } from '../data/pageContent'
import { featuredProducts, siteName } from '../data/site'

const route = useRoute()

const detail = computed(() => featuredProducts.find((item) => item.id === String(route.params.id)) ?? null)

const efficacyItems = computed(() => {
  if (!detail.value) {
    return []
  }

  if (detail.value.detailSections?.length) {
    return detail.value.detailSections
  }

  return [
    {
      title: '核心定位',
      description: detail.value.description || detail.value.subtitle,
    },
    {
      title: '适用场景',
      description: `适用于 ${detail.value.tags.join('、')} 相关的产品展示与护理内容说明。`,
    },
    {
      title: '后续扩展',
      description: '可继续补充产品规格、核心成分、适用肤质、使用建议与护理搭配等内容，形成更完整的展示页面。',
    },
  ]
})

onMounted(() => {
  document.title = `${siteName} - 产品详情`
})
</script>

<template>
  <SourceSiteShell>
    <section v-if="detail" class="site-section source-product-detail">
      <div class="site-container">
        <BreadcrumbTrail :items="productDetailPage.detailFallbackBreadcrumbs" :current="detail.title" />
      </div>

      <div class="site-container source-product-detail__hero">
        <div class="source-product-detail__media">
          <img :src="detail.image" :alt="detail.title" />
        </div>

        <div class="source-product-detail__info">
          <p class="source-product-detail__eyebrow">{{ detail.tags.join(' / ') }}</p>
          <h1>{{ detail.title }}</h1>
          <p>{{ detail.description || productDetailPage.fallbackDescription }}</p>
          <div class="source-product-detail__actions">
            <span class="site-button site-button-solid">{{ productDetailPage.primaryActionLabel }}</span>
            <RouterLink class="site-button" to="/cpzx">{{ productDetailPage.backLabel }}</RouterLink>
          </div>
        </div>
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="productDetailPage.efficacyHeading.eyebrow"
          :title="detail.detailTitle || productDetailPage.efficacyHeading.fallbackTitle"
          :description="productDetailPage.efficacyHeading.description"
        />

        <div class="source-product-detail__grid">
          <article v-for="item in efficacyItems" :key="item.title" class="source-product-detail__card">
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-product-detail__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 460px);
  gap: 36px;
  margin-top: 28px;
  margin-bottom: 72px;
}

.source-product-detail__media img {
  width: 100%;
  background: #fff;
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-product-detail__info {
  align-self: center;
}

.source-product-detail__eyebrow {
  margin: 0 0 12px;
  color: var(--site-accent);
  font-size: 14px;
}

.source-product-detail__info h1 {
  margin: 0 0 16px;
  color: var(--site-text-strong);
  font-size: clamp(32px, 3vw, 52px);
  line-height: 1.15;
}

.source-product-detail__info p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.9;
}

.source-product-detail__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}

.source-product-detail__actions span {
  cursor: default;
}

.source-product-detail__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.source-product-detail__card {
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-product-detail__card div {
  display: grid;
  gap: 12px;
  padding: 24px;
}

.source-product-detail__card h3 {
  margin: 0;
  color: var(--site-text-strong);
}

.source-product-detail__card p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.8;
}

.source-product-detail__card a {
  color: var(--site-accent-strong);
  font-weight: 600;
  text-decoration: none;
}

@media (max-width: 960px) {
  .source-product-detail__hero,
  .source-product-detail__grid {
    grid-template-columns: 1fr;
  }
}
</style>
