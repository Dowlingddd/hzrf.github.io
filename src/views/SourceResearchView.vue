<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import SubNavTabs from '../components/SubNavTabs.vue'
import { researchPage } from '../data/pageContent'
import { siteName } from '../data/site'

const activeSectionId = ref(researchPage.contentNav[0]?.targetId ?? '')
let sectionObserver: IntersectionObserver | null = null

const scrollToSection = (targetId: string) => {
  document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  document.title = `${siteName} - ${researchPage.currentLabel}`

  nextTick(() => {
    const sections = researchPage.contentNav
      .map((item) => document.getElementById(item.targetId))
      .filter((section): section is HTMLElement => section instanceof HTMLElement)

    if (!sections.length) {
      return
    }

    sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (visibleEntry?.target.id) {
          activeSectionId.value = visibleEntry.target.id
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.2, 0.45, 0.7],
      },
    )

    sections.forEach((section) => sectionObserver?.observe(section))
  })
})

onBeforeUnmount(() => {
  sectionObserver?.disconnect()
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="researchPage.hero.title" :description="researchPage.hero.description" :image="researchPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-research__top">
        <SubNavTabs :items="researchPage.subNav || []" />
        <BreadcrumbTrail :items="researchPage.breadcrumbs" :current="researchPage.currentLabel" />
      </div>

      <div class="site-container source-research__layout">
        <aside class="source-research__side-nav">
          <button
            v-for="item in researchPage.contentNav"
            :key="item.targetId"
            type="button"
            class="source-research__side-btn"
            :class="{ 'is-active': activeSectionId === item.targetId }"
            @click="scrollToSection(item.targetId)"
          >
            {{ item.label }}
          </button>
        </aside>

        <div class="source-research__content">
          <section id="research-center" class="source-research__section">
            <SectionHeading
              :eyebrow="researchPage.introSection.eyebrow"
              :title="researchPage.introSection.title"
              :description="researchPage.introSection.description"
            />

            <div class="source-research__intro-card">
              <div class="source-research__intro-copy">
                <p v-for="paragraph in researchPage.introSection.paragraphs" :key="paragraph">
                  {{ paragraph }}
                </p>

                <ul class="source-research__intro-notes">
                  <li v-for="note in researchPage.introSection.notes" :key="note">
                    {{ note }}
                  </li>
                </ul>
              </div>

              <div class="source-research__intro-media">
                <img :src="researchPage.introSection.image" :alt="researchPage.introSection.title" />
              </div>
            </div>
          </section>

          <section id="bfs-technology" class="source-research__section">
            <SectionHeading
              :eyebrow="researchPage.technologySection.eyebrow"
              :title="researchPage.technologySection.title"
              :description="researchPage.technologySection.description"
            />

            <div class="source-research__tech-grid">
              <article v-for="card in researchPage.technologySection.cards" :key="card.title" class="source-research__tech-card">
                <h3>{{ card.title }}</h3>
                <p>{{ card.summary }}</p>
                <ul>
                  <li v-for="point in card.points" :key="point">{{ point }}</li>
                </ul>
              </article>
            </div>
          </section>

          <section id="patent-showcase" class="source-research__section">
            <SectionHeading
              :eyebrow="researchPage.patentSection.eyebrow"
              :title="researchPage.patentSection.title"
              :description="researchPage.patentSection.description"
            />

            <div class="source-research__patent-grid">
              <article v-for="card in researchPage.patentSection.cards" :key="card.title" class="source-research__patent-card">
                <span>{{ card.tag }}</span>
                <h3>{{ card.title }}</h3>
                <p>{{ card.description }}</p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-research__top {
  display: grid;
  gap: 18px;
  margin-bottom: 40px;
}

.source-research__layout {
  display: grid;
  grid-template-columns: 164px minmax(0, 1fr);
  gap: 36px;
  align-items: start;
}

.source-research__side-nav {
  position: sticky;
  top: 112px;
  display: grid;
  gap: 12px;
  padding: 18px 14px;
  background: linear-gradient(180deg, #f6f0d9 0%, #fbf8ef 100%);
  border: 1px solid rgba(166, 141, 70, 0.18);
  border-radius: 24px;
}

.source-research__side-btn {
  width: 100%;
  padding: 14px 12px;
  color: #7b6b3f;
  text-align: left;
  background: rgba(255, 255, 255, 0.56);
  border: 1px solid transparent;
  border-radius: 16px;
  transition:
    color 0.2s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.source-research__side-btn:hover,
.source-research__side-btn.is-active {
  color: var(--site-text-strong);
  background: #fff;
  border-color: rgba(166, 141, 70, 0.28);
  transform: translateX(2px);
}

.source-research__content {
  display: grid;
  gap: 36px;
}

.source-research__section {
  padding: 36px;
  background:
    linear-gradient(#f4f6fa 1px, transparent 1px),
    linear-gradient(90deg, #f4f6fa 1px, transparent 1px),
    #fff;
  background-size: 28px 28px;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-research__intro-card {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(300px, 460px);
  gap: 28px;
  align-items: center;
}

.source-research__intro-copy {
  display: grid;
  gap: 18px;
}

.source-research__intro-copy p,
.source-research__tech-card p,
.source-research__patent-card p {
  margin: 0;
  color: var(--site-text);
  line-height: 1.9;
}

.source-research__intro-notes,
.source-research__tech-card ul {
  margin: 0;
  padding-left: 18px;
  color: var(--site-text);
  line-height: 1.85;
}

.source-research__intro-notes {
  display: grid;
  gap: 10px;
  padding: 18px 18px 18px 36px;
  background: rgba(194, 38, 47, 0.05);
  border-radius: 20px;
}

.source-research__intro-media img {
  width: 100%;
  display: block;
  padding: 20px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 24px;
}

.source-research__tech-grid,
.source-research__patent-grid {
  display: grid;
  gap: 22px;
}

.source-research__tech-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.source-research__patent-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.source-research__tech-card,
.source-research__patent-card {
  display: grid;
  align-content: start;
  gap: 14px;
  min-height: 100%;
  padding: 24px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(20, 35, 59, 0.08);
  border-radius: 22px;
}

.source-research__tech-card h3,
.source-research__patent-card h3 {
  margin: 0;
  color: var(--site-text-strong);
  font-size: 24px;
  line-height: 1.3;
}

.source-research__tech-card ul {
  display: grid;
  gap: 10px;
}

.source-research__patent-card span {
  display: inline-flex;
  width: fit-content;
  padding: 6px 12px;
  color: var(--site-accent-strong);
  font-size: 13px;
  background: rgba(194, 38, 47, 0.08);
  border-radius: 999px;
}

@media (max-width: 960px) {
  .source-research__layout,
  .source-research__intro-card,
  .source-research__tech-grid,
  .source-research__patent-grid {
    grid-template-columns: 1fr;
  }

  .source-research__side-nav {
    position: static;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .source-research__section {
    padding: 24px;
    background-size: 22px 22px;
  }

  .source-research__side-nav {
    grid-template-columns: 1fr;
  }
}
</style>
