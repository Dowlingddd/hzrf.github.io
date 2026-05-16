<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch, type ComponentPublicInstance } from 'vue'

import SectionHeading from '../components/SectionHeading.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import {
  aboutIntro,
  contactItems,
  featuredProducts,
  homeContactMap,
  homeHero,
  homeLeadNews,
  homeSideNews,
  siteName,
  spotlightCards,
} from '../data/site'

const pageRef = ref<HTMLElement | null>(null)
const sectionElements = ref<HTMLElement[]>([])
const videoElements = ref<Array<HTMLVideoElement | null>>([])

const activeSectionIndex = ref(0)
const currentHeroIndex = ref(0)
const submitState = ref<'idle' | 'success'>('idle')

const form = reactive({
  name: '',
  phone: '',
  company: '',
  address: '',
  question: '',
})

const totalSections = computed(() => sectionElements.value.length || 1)
const currentHero = computed(() => homeHero[currentHeroIndex.value] ?? homeHero[0])
const headerVariant = computed(() => (activeSectionIndex.value === 0 ? 'transparent' : 'default'))
const isHeroSectionActive = computed(() => activeSectionIndex.value === 0)

let sectionObserver: IntersectionObserver | null = null
let heroFallbackTimer: number | null = null

function setSectionRef(index: number) {
  return (element: Element | ComponentPublicInstance | null) => {
    if (element instanceof HTMLElement) {
      sectionElements.value[index] = element
    }
  }
}

function setVideoRef(index: number) {
  return (element: Element | ComponentPublicInstance | null) => {
    videoElements.value[index] = element instanceof HTMLVideoElement ? element : null
  }
}

function clearHeroTimer() {
  if (heroFallbackTimer !== null) {
    window.clearTimeout(heroFallbackTimer)
    heroFallbackTimer = null
  }
}

function goToHero(index: number) {
  currentHeroIndex.value = index
}

function nextHero() {
  currentHeroIndex.value = (currentHeroIndex.value + 1) % homeHero.length
}

function playActiveHero() {
  clearHeroTimer()

  for (const video of videoElements.value) {
    if (!video) {
      continue
    }

    video.pause()
    video.onended = null
  }

  if (!isHeroSectionActive.value) {
    return
  }

  const activeSlide = currentHero.value
  const activeVideo = videoElements.value[currentHeroIndex.value]

  if (activeSlide.kind !== 'video' || !activeVideo) {
    heroFallbackTimer = window.setTimeout(nextHero, activeSlide.delayMs ?? 3500)
    return
  }

  activeVideo.currentTime = 0
  const playPromise = activeVideo.play()
  activeVideo.onended = () => {
    nextHero()
  }

  if (playPromise?.catch) {
    playPromise.catch(() => {
      heroFallbackTimer = window.setTimeout(nextHero, activeSlide.delayMs ?? 3500)
    })
  }
}

function scrollToSection(index: number) {
  const target = sectionElements.value[index]
  if (!target) {
    return
  }

  target.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

function scrollToNextSection() {
  const nextIndex = Math.min(activeSectionIndex.value + 1, totalSections.value - 1)
  scrollToSection(nextIndex)
}

function submitConsultation() {
  if (!form.name || !form.phone || !form.address || !form.question) {
    submitState.value = 'idle'
    return
  }

  submitState.value = 'success'
}

watch([currentHeroIndex, isHeroSectionActive], () => {
  void nextTick(() => {
    playActiveHero()
  })
})

onMounted(async () => {
  document.title = `${siteName} - 首页`

  await nextTick()

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)

      if (!visibleEntries.length) {
        return
      }

      const index = sectionElements.value.findIndex((item) => item === visibleEntries[0].target)
      if (index >= 0) {
        activeSectionIndex.value = index
      }
    },
    {
      root: pageRef.value,
      threshold: [0.35, 0.6, 0.85],
    },
  )

  for (const section of sectionElements.value) {
    sectionObserver.observe(section)
  }

  playActiveHero()
})

onBeforeUnmount(() => {
  sectionObserver?.disconnect()
  clearHeroTimer()
})
</script>

<template>
  <div class="home-layout">
    <SiteHeader :variant="headerVariant" />

    <div class="home-page-num">
      <em>
        <span class="num">{{ String(activeSectionIndex + 1).padStart(2, '0') }}</span>
        <i class="line">/</i>
        <span class="total">{{ String(totalSections).padStart(2, '0') }}</span>
      </em>
    </div>

    <button class="home-mouse" type="button" aria-label="滚动到下一屏" @click="scrollToNextSection" />

    <main ref="pageRef" class="home-page">
      <section :ref="setSectionRef(0)" class="home-screen home-screen--hero">
        <div class="home-hero">
          <div class="home-hero__slides">
            <article
              v-for="(slide, index) in homeHero"
              :key="slide.id"
              class="home-hero__slide"
              :class="{ 'is-active': index === currentHeroIndex }"
            >
              <video
                v-if="slide.kind === 'video'"
                :ref="setVideoRef(index)"
                class="home-hero__media"
                :src="slide.media"
                :poster="slide.poster"
                muted
                playsinline
                webkit-playsinline="true"
                x-webkit-airplay="true"
                x5-video-player-type="h5"
                x5-video-player-fullscreen="true"
                preload="metadata"
              />
              <img v-else class="home-hero__media" :src="slide.media" :alt="slide.title" />
            </article>
          </div>

          <div class="home-hero__overlay" />

          <div class="site-container home-hero__content" :class="`is-${currentHero.textTone || 'light'}`">
            <div class="home-hero__text">
              <p class="home-hero__eyebrow">{{ currentHero.eyebrow }}</p>
              <h1>
                <span>{{ currentHero.title }}</span>
                <strong v-if="currentHero.titleStrong">{{ currentHero.titleStrong }}</strong>
              </h1>
              <p class="home-hero__subtitle">{{ currentHero.subtitle }}</p>
            </div>
          </div>

          <div class="home-hero__pagination">
            <button
              v-for="(slide, index) in homeHero"
              :key="slide.id"
              type="button"
              class="home-hero__bullet"
              :class="{ 'is-active': index === currentHeroIndex }"
              @click="goToHero(index)"
            />
          </div>
        </div>
      </section>

      <section :ref="setSectionRef(1)" class="home-screen home-screen--about">
        <div class="site-container home-about">
          <div class="home-screen__header">
            <SectionHeading eyebrow="About" :title="aboutIntro.title" :description="aboutIntro.subtitle" />
          </div>

          <div class="home-about__body">
            <div class="home-about__image">
              <img :src="aboutIntro.image" :alt="aboutIntro.title" />
            </div>
            <div class="home-about__content">
              <div class="home-about__since">
                <span>SINCE</span>
                <strong>{{ aboutIntro.since }}</strong>
              </div>
              <h2>{{ aboutIntro.tagline }}</h2>
              <p>{{ aboutIntro.description }}</p>
              <RouterLink class="site-button site-button-solid" :to="aboutIntro.to">了解更多</RouterLink>
            </div>
          </div>
        </div>
      </section>

      <section :ref="setSectionRef(2)" class="home-screen home-screen--products">
        <div class="site-container home-products">
          <div class="home-screen__header">
            <SectionHeading eyebrow="Products" title="品牌星品" description="品牌星品模块已经切成配置驱动结构，后续你可以继续增删产品或替换成接口数据。" />
          </div>

          <div class="home-products__grid">
            <RouterLink v-for="product in featuredProducts.slice(0, 5)" :key="product.id" class="home-products__card" :to="product.to">
              <div class="home-products__image-wrap">
                <img :src="product.image" :alt="product.title" />
              </div>
              <div class="home-products__body">
                <p class="home-products__tags">{{ product.tags.join(' / ') }}</p>
                <h3>{{ product.title }}</h3>
                <p>{{ product.description || product.subtitle }}</p>
              </div>
            </RouterLink>
          </div>
        </div>
      </section>

      <section :ref="setSectionRef(3)" class="home-screen home-screen--news">
        <div class="site-container home-news">
          <div class="home-screen__header">
            <SectionHeading eyebrow="News" title="品牌资讯" description="资讯区块按参考站的主次结构拆成左侧焦点轮播和右侧条目列表，后续方便继续改造为 CMS 模式。" />
          </div>

          <div class="home-news__body">
            <div class="home-news__lead">
              <RouterLink v-for="item in homeLeadNews" :key="item.to" :to="item.to" class="home-news__lead-card">
                <img :src="item.image" :alt="item.title" />
                <div>
                  <h3>{{ item.title }}</h3>
                  <time>{{ item.date }}</time>
                </div>
              </RouterLink>
            </div>

            <div class="home-news__list">
              <RouterLink v-for="item in homeSideNews" :key="item.to" :to="item.to" class="home-news__item">
                <div class="home-news__item-image">
                  <img :src="item.image" :alt="item.title" />
                </div>
                <div class="home-news__item-body">
                  <h3>{{ item.title }}</h3>
                  <p>{{ item.excerpt }}</p>
                  <time>{{ item.date }}</time>
                </div>
              </RouterLink>
            </div>
          </div>
        </div>
      </section>

      <section :ref="setSectionRef(4)" class="home-screen home-screen--panorama">
        <div class="site-container home-panorama">
          <div class="home-screen__header">
            <SectionHeading eyebrow="Panoramic Module" title="走进华泽睿孚・全景模块" description="该区块已改成纯配置驱动卡片，后续你可以自由调整跳转目标、图片和说明文案。" />
          </div>

          <div class="home-panorama__grid">
            <RouterLink
              v-for="item in spotlightCards"
              :key="item.to"
              class="home-panorama__card"
              :class="`is-${item.title.length > 5 ? 'wide' : 'normal'}`"
              :to="item.to"
            >
              <img :src="item.image" :alt="item.title" />
              <div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
                <span>了解更多</span>
              </div>
            </RouterLink>
          </div>
        </div>
      </section>

      <section :ref="setSectionRef(5)" class="home-screen home-screen--contact">
        <div class="site-container home-contact">
          <div class="home-contact__left">
            <div class="home-screen__header">
              <SectionHeading eyebrow="Contact" title="联系我们" description="联系方式和在线咨询表单都已切成源码版，后续可以直接接入真实接口和校验逻辑。" />
            </div>

            <div class="home-contact__list">
              <article v-for="item in contactItems" :key="item.label" class="home-contact__item">
                <img v-if="item.icon" :src="item.icon" :alt="item.label" />
                <div>
                  <strong>{{ item.label }}</strong>
                  <p>{{ item.value }}</p>
                </div>
              </article>
            </div>

            <div class="home-contact__map">
              <img :src="homeContactMap" alt="联系地图" />
            </div>
          </div>

          <div class="home-contact__right">
            <h3>在线咨询</h3>
            <form class="home-contact__form" @submit.prevent="submitConsultation">
              <label>
                <span>您的姓名</span>
                <input v-model="form.name" type="text" placeholder="请输入您的姓名" />
              </label>
              <label>
                <span>您的电话</span>
                <input v-model="form.phone" type="tel" placeholder="请输入您的电话" />
              </label>
              <label>
                <span>公司名称</span>
                <input v-model="form.company" type="text" placeholder="请输入公司名称" />
              </label>
              <label>
                <span>地址</span>
                <input v-model="form.address" type="text" placeholder="请输入地址" />
              </label>
              <label>
                <span>您的问题</span>
                <textarea v-model="form.question" rows="4" placeholder="请输入您的问题" />
              </label>
              <button type="submit" class="site-button site-button-solid">提交信息</button>
              <p v-if="submitState === 'success'" class="home-contact__success">当前为本地演示提交流程，后续可直接接入你的业务接口。</p>
            </form>
          </div>
        </div>
      </section>

      <section :ref="setSectionRef(6)" class="home-screen home-screen--footer">
        <SiteFooter />
      </section>
    </main>
  </div>
</template>

<style scoped>
.home-layout {
  background: #fff;
}

.home-page {
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-snap-type: y proximity;
}

.home-screen {
  position: relative;
  min-height: 100vh;
  scroll-snap-align: start;
  background: #fff;
}

.home-screen--footer {
  min-height: auto;
}

.home-screen__header {
  margin-bottom: 36px;
}

.home-page-num {
  position: fixed;
  top: 50%;
  left: min(48px, 3vw);
  z-index: 30;
  transform: translateY(-50%);
  color: #ccd2db;
  font-size: 18px;
  font-weight: 700;
}

.home-page-num em {
  display: grid;
  justify-items: center;
  gap: 6px;
  font-style: normal;
  writing-mode: vertical-rl;
}

.home-page-num .num {
  color: #7a8493;
}

.home-mouse {
  position: fixed;
  right: min(48px, 3vw);
  bottom: 42px;
  z-index: 30;
  width: 24px;
  height: 36px;
  background: url('/voolga/static/images/mouse.svg') no-repeat center / contain;
  border: 0;
}

.home-hero {
  position: relative;
  min-height: 100vh;
}

.home-hero__slides,
.home-hero__slide,
.home-hero__media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.home-hero__slide {
  opacity: 0;
  transition: opacity 0.45s ease;
}

.home-hero__slide.is-active {
  opacity: 1;
}

.home-hero__media {
  object-fit: cover;
}

.home-hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(8, 18, 40, 0.56) 0%, rgba(8, 18, 40, 0.18) 42%, rgba(8, 18, 40, 0.06) 100%);
  z-index: 1;
}

.home-hero__content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  min-height: 100vh;
}

.home-hero__text {
  max-width: 760px;
}

.home-hero__content.is-light {
  color: #fff;
}

.home-hero__eyebrow {
  margin: 0 0 16px;
  font-size: clamp(20px, 1.8vw, 34px);
  letter-spacing: 0.18em;
}

.home-hero__text h1 {
  margin: 0;
  font-size: clamp(44px, 4vw, 72px);
  line-height: 1.04;
  font-weight: 600;
}

.home-hero__text h1 strong {
  margin-left: 14px;
  font-size: clamp(56px, 5vw, 92px);
}

.home-hero__subtitle {
  max-width: 520px;
  margin-top: 22px;
  color: rgba(255, 255, 255, 0.84);
  font-size: 16px;
  line-height: 1.9;
}

.home-hero__pagination {
  position: absolute;
  right: 50%;
  bottom: 30px;
  z-index: 3;
  display: flex;
  gap: 10px;
  transform: translateX(50%);
}

.home-hero__bullet {
  position: relative;
  width: 22px;
  height: 22px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 50%;
}

.home-hero__bullet::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  background: #fff;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.home-hero__bullet.is-active {
  border-color: #fff;
}

.home-screen--about,
.home-screen--products,
.home-screen--news,
.home-screen--panorama,
.home-screen--contact {
  display: flex;
  align-items: center;
  padding: 110px 0 70px;
}

.home-about__body {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(340px, 460px);
  gap: 42px;
  align-items: center;
}

.home-about__image img,
.home-contact__map img {
  width: 100%;
  display: block;
  border-radius: 24px;
}

.home-about__since {
  display: inline-flex;
  align-items: end;
  gap: 10px;
  color: var(--site-accent);
  font-weight: 700;
}

.home-about__since strong {
  font-size: 36px;
  line-height: 1;
}

.home-about__content h2 {
  margin: 18px 0;
  color: var(--site-text-strong);
  font-size: 28px;
}

.home-about__content p {
  margin: 0 0 28px;
  color: var(--site-text);
  line-height: 1.9;
}

.home-products__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 18px;
}

.home-products__card,
.home-news__lead-card,
.home-news__item,
.home-panorama__card,
.home-contact__right {
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
  box-shadow: var(--site-shadow);
}

.home-products__image-wrap {
  aspect-ratio: 4 / 5;
  overflow: hidden;
}

.home-products__image-wrap img,
.home-news__lead-card img,
.home-news__item img,
.home-panorama__card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.home-products__body {
  padding: 18px;
}

.home-products__tags {
  margin: 0 0 8px;
  color: var(--site-accent);
  font-size: 13px;
}

.home-products__body h3,
.home-news__lead-card h3,
.home-news__item h3,
.home-panorama__card h3 {
  margin: 0 0 10px;
  color: var(--site-text-strong);
  line-height: 1.45;
}

.home-products__body p,
.home-news__item p,
.home-panorama__card p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.75;
}

.home-news__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  gap: 24px;
}

.home-news__lead {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.home-news__lead-card div,
.home-panorama__card div {
  padding: 22px;
}

.home-news__lead-card time,
.home-news__item time {
  color: var(--site-accent);
  font-size: 13px;
}

.home-news__list {
  display: grid;
  gap: 18px;
}

.home-news__item {
  display: grid;
  grid-template-columns: 124px minmax(0, 1fr);
}

.home-news__item-image {
  overflow: hidden;
}

.home-news__item-body {
  padding: 18px;
}

.home-panorama__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.home-panorama__card {
  position: relative;
  min-height: 260px;
}

.home-panorama__card span {
  display: inline-block;
  margin-top: 14px;
  color: var(--site-accent-strong);
  font-weight: 600;
}

.home-contact {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) 430px;
  gap: 30px;
}

.home-contact__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 18px;
}

.home-contact__item {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 18px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 20px;
}

.home-contact__item img {
  width: 48px;
  height: 48px;
  flex: 0 0 48px;
}

.home-contact__item strong,
.home-contact__right h3 {
  color: var(--site-text-strong);
}

.home-contact__item strong,
.home-contact__item p {
  display: block;
  margin: 0;
}

.home-contact__item p {
  margin-top: 4px;
  color: var(--site-text);
}

.home-contact__right {
  padding: 28px;
}

.home-contact__right h3 {
  margin: 0 0 18px;
  font-size: 24px;
}

.home-contact__form {
  display: grid;
  gap: 14px;
}

.home-contact__form label {
  display: grid;
  gap: 8px;
}

.home-contact__form span {
  color: var(--site-text-strong);
  font-size: 14px;
}

.home-contact__form input,
.home-contact__form textarea {
  width: 100%;
  padding: 14px 16px;
  color: var(--site-text-strong);
  font: inherit;
  background: #f7f8fb;
  border: 1px solid var(--site-border);
  border-radius: 14px;
  box-sizing: border-box;
}

.home-contact__success {
  margin: 0;
  color: var(--site-accent-strong);
}

@media (max-width: 1280px) {
  .home-products__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .home-panorama__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .home-page {
    scroll-snap-type: none;
  }

  .home-page-num,
  .home-mouse {
    display: none;
  }

  .home-screen--about,
  .home-screen--products,
  .home-screen--news,
  .home-screen--panorama,
  .home-screen--contact {
    min-height: auto;
  }

  .home-about__body,
  .home-news__body,
  .home-contact {
    grid-template-columns: 1fr;
  }

  .home-news__lead {
    grid-template-columns: 1fr;
  }

  .home-contact__list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .home-hero__text h1 strong {
    display: block;
    margin-left: 0;
    margin-top: 10px;
  }

  .home-products__grid,
  .home-panorama__grid {
    grid-template-columns: 1fr;
  }

  .home-news__item {
    grid-template-columns: 1fr;
  }

  .home-news__item-image img {
    aspect-ratio: 16 / 9;
  }
}
</style>
