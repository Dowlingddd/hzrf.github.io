<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { stockPage } from '../data/pageContent'
import { siteName } from '../data/site'

type StockState = {
  price: string
  change: string
  changePercent: string
  high: string
  low: string
  prevClose: string
  volume: string
  amount: string
  updatedAt: string
  rising: boolean
}

const stock = ref<StockState>({
  price: '--',
  change: '--',
  changePercent: '--',
  high: '--',
  low: '--',
  prevClose: '--',
  volume: '--',
  amount: '--',
  updatedAt: '--',
  rising: true,
})

let timer: number | undefined

function updateFromQuote(raw: string) {
  const parts = raw.split('~')
  const change = Number(parts[31] || 0)
  const rising = change >= 0

  stock.value = {
    price: parts[3] || '--',
    change: `${rising ? '+' : ''}${parts[31] || '--'}`,
    changePercent: `${rising ? '+' : ''}${parts[32] || '--'}%`,
    high: parts[33] || '--',
    low: parts[34] || '--',
    prevClose: parts[4] || '--',
    volume: parts[6] ? `${(Number(parts[6]) / 10000).toFixed(2)} 万手` : '--',
    amount: parts[37] ? `${parts[37]} 万元` : '--',
    updatedAt: new Date().toLocaleString(),
    rising,
  }
}

function loadQuote() {
  if (!stockPage.quoteSymbol) {
    stock.value = {
      price: '--',
      change: '--',
      changePercent: '--',
      high: '--',
      low: '--',
      prevClose: '--',
      volume: '--',
      amount: '--',
      updatedAt: '暂未披露',
      rising: true,
    }
    return
  }

  const quoteWindow = window as unknown as Record<string, string | undefined>
  const script = document.createElement('script')
  script.src = `https://qt.gtimg.cn/q=${stockPage.quoteSymbol}&_=${Date.now()}`

  script.onload = () => {
    const value = quoteWindow[`v_${stockPage.quoteSymbol}`]
    if (typeof value === 'string' && value) {
      updateFromQuote(value)
    }
    script.remove()
  }

  document.head.appendChild(script)
}

onMounted(() => {
  document.title = `${siteName} - ${stockPage.hero.title}`
  loadQuote()
  if (stockPage.quoteSymbol) {
    timer = window.setInterval(loadQuote, stockPage.refreshMs)
  }
})

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer)
  }
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="stockPage.hero.title" :description="stockPage.hero.description" :image="stockPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-stock__top">
        <SubNavTabs :items="stockPage.subNav || []" />
        <BreadcrumbTrail :items="stockPage.breadcrumbs" :current="stockPage.currentLabel" />
      </div>

      <div class="site-container">
        <SectionHeading
          :eyebrow="stockPage.sectionHeading.eyebrow"
          :title="stockPage.sectionHeading.title"
          :description="stockPage.sectionHeading.description"
        />

        <section class="source-stock__panel">
          <div class="source-stock__headline">
            <div>
              <p>{{ stockPage.companyName }}</p>
              <h2>{{ stockPage.stockCode }}</h2>
            </div>
            <div class="source-stock__price" :class="{ 'is-fall': !stock.rising }">
              <strong>{{ stock.price }}</strong>
              <span>{{ stock.change }}</span>
              <span>{{ stock.changePercent }}</span>
            </div>
          </div>

          <div class="source-stock__grid">
            <article><span>{{ stockPage.metricLabels.high }}</span><strong>{{ stock.high }}</strong></article>
            <article><span>{{ stockPage.metricLabels.low }}</span><strong>{{ stock.low }}</strong></article>
            <article><span>{{ stockPage.metricLabels.prevClose }}</span><strong>{{ stock.prevClose }}</strong></article>
            <article><span>{{ stockPage.metricLabels.volume }}</span><strong>{{ stock.volume }}</strong></article>
            <article><span>{{ stockPage.metricLabels.amount }}</span><strong>{{ stock.amount }}</strong></article>
            <article><span>{{ stockPage.metricLabels.updatedAt }}</span><strong>{{ stock.updatedAt }}</strong></article>
          </div>
        </section>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-stock__top {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}

.source-stock__panel {
  padding: 32px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-stock__headline {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
}

.source-stock__headline p,
.source-stock__headline h2 {
  margin: 0;
}

.source-stock__headline p {
  color: var(--site-text);
}

.source-stock__headline h2 {
  margin-top: 8px;
  color: var(--site-text-strong);
  font-size: clamp(32px, 3vw, 48px);
}

.source-stock__price {
  display: grid;
  justify-items: end;
  color: #ff1944;
}

.source-stock__price.is-fall {
  color: #00b42a;
}

.source-stock__price strong {
  font-size: clamp(42px, 4vw, 64px);
  line-height: 1;
}

.source-stock__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.source-stock__grid article {
  padding: 22px;
  background: #f7f8fb;
  border-radius: 22px;
}

.source-stock__grid span,
.source-stock__grid strong {
  display: block;
}

.source-stock__grid span {
  color: var(--site-text);
  margin-bottom: 10px;
}

.source-stock__grid strong {
  color: var(--site-text-strong);
  font-size: 22px;
}

@media (max-width: 900px) {
  .source-stock__headline,
  .source-stock__grid {
    grid-template-columns: 1fr;
  }

  .source-stock__headline {
    display: grid;
  }

  .source-stock__price {
    justify-items: start;
  }
}
</style>
