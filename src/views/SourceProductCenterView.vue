<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import { productCenterPage } from '../data/pageContent'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import { featuredProducts, productGroups, siteName } from '../data/site'

const route = useRoute()
const router = useRouter()

const activeCategory = computed(() => {
  const aid = route.query.aid
  return typeof aid === 'string' && aid ? aid : 'all'
})

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') {
    return featuredProducts
  }

  return featuredProducts.filter((item) => item.category === activeCategory.value)
})

function changeCategory(categoryId: string) {
  router.push({
    path: '/cpzx',
    hash: '#productMenu',
    query: categoryId === 'all' ? {} : { aid: categoryId },
  })
}

onMounted(() => {
  document.title = `${siteName} - 产品中心`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="productCenterPage.hero.title" :description="productCenterPage.hero.description" :image="productCenterPage.hero.image" />

    <section class="site-section">
      <div class="site-container product-center">
        <aside class="product-center__filters">
          <SectionHeading
            :eyebrow="productCenterPage.filterHeading.eyebrow"
            :title="productCenterPage.filterHeading.title"
            :description="productCenterPage.filterHeading.description"
          />

          <section v-for="group in productGroups" :key="group.id" class="product-center__group">
            <h3>{{ group.label }}</h3>
            <button
              v-for="category in group.categories"
              :key="`${group.id}-${category.id}`"
              type="button"
              class="product-center__filter"
              :class="{ 'is-active': category.id === activeCategory }"
              @click="changeCategory(category.id)"
            >
              {{ category.label }}
            </button>
          </section>
        </aside>

        <div id="productMenu" class="product-center__content">
          <SectionHeading
            :eyebrow="productCenterPage.collectionHeading.eyebrow"
            :title="productCenterPage.collectionHeading.title"
            :description="productCenterPage.collectionDescription(filteredProducts.length)"
          />

          <div class="product-center__grid">
            <article v-for="product in filteredProducts" :key="product.id" class="product-center__card">
              <div class="product-center__image-wrap">
                <img :src="product.image" :alt="product.title" />
              </div>
              <div class="product-center__body">
                <p class="product-center__tags">{{ product.tags.join(' / ') }}</p>
                <h3>{{ product.title }}</h3>
                <p>{{ product.subtitle }}</p>
                <div class="product-center__actions">
                  <RouterLink class="site-button site-button-solid" :to="product.to">查看详情</RouterLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.product-center {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 28px;
}

.product-center__filters {
  align-self: start;
  padding: 30px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
  position: sticky;
  top: 108px;
}

.product-center__group + .product-center__group {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--site-border);
}

.product-center__group h3 {
  margin: 0 0 16px;
  color: var(--site-text-strong);
  font-size: 18px;
}

.product-center__filter {
  width: 100%;
  margin-bottom: 12px;
  padding: 13px 16px;
  color: var(--site-text);
  text-align: left;
  background: #f8f9fc;
  border: 1px solid transparent;
  border-radius: 14px;
  transition: all 0.2s ease;
}

.product-center__filter.is-active,
.product-center__filter:hover {
  color: var(--site-accent-strong);
  background: rgba(194, 38, 47, 0.06);
  border-color: rgba(194, 38, 47, 0.18);
}

.product-center__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.product-center__card {
  overflow: hidden;
  background: #fff;
  border-radius: 24px;
  box-shadow: var(--site-shadow);
}

.product-center__image-wrap {
  aspect-ratio: 4 / 4.6;
  overflow: hidden;
}

.product-center__image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.product-center__card:hover img {
  transform: scale(1.05);
}

.product-center__body {
  display: grid;
  gap: 12px;
  padding: 24px;
}

.product-center__tags {
  margin: 0;
  color: var(--site-accent);
  font-size: 13px;
}

.product-center__body h3 {
  margin: 0;
  color: var(--site-text-strong);
  font-size: 24px;
  line-height: 1.4;
}

.product-center__body p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.8;
}

.product-center__actions {
  margin-top: 6px;
}

@media (max-width: 1100px) {
  .product-center {
    grid-template-columns: 1fr;
  }

  .product-center__filters {
    position: static;
  }
}

@media (max-width: 768px) {
  .product-center__grid {
    grid-template-columns: 1fr;
  }
}
</style>
