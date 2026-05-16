<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

import { headerLogo, navLinks, siteName } from '../data/site'

const props = withDefaults(defineProps<{
  variant?: 'default' | 'transparent'
}>(), {
  variant: 'default',
})

const route = useRoute()
const mobileOpen = ref(false)

const currentPath = computed(() => route.path)

function closeMenu() {
  mobileOpen.value = false
}
</script>

<template>
  <header class="site-header" :class="`is-${props.variant}`">
    <div class="site-container site-header__inner">
      <RouterLink class="site-header__brand" to="/" @click="closeMenu">
        <img :src="headerLogo" :alt="siteName" />
      </RouterLink>

      <button class="site-header__toggle" type="button" @click="mobileOpen = !mobileOpen">
        <span />
        <span />
        <span />
      </button>

      <nav class="site-header__nav" :class="{ 'is-open': mobileOpen }">
        <RouterLink
          v-for="item in navLinks"
          :key="item.to"
          class="site-header__link"
          :class="{ 'is-active': item.to === '/' ? currentPath === '/' : currentPath.startsWith(item.to) }"
          :to="item.to"
          @click="closeMenu"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(10, 32, 75, 0.08);
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    backdrop-filter 0.3s ease;
}

.site-header.is-transparent {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: transparent;
  border-bottom-color: transparent;
  backdrop-filter: none;
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 84px;
}

.site-header__brand img {
  display: block;
  width: auto;
  height: 42px;
}

.site-header__nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.site-header__link {
  position: relative;
  color: #24324a;
  font-size: 15px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-header.is-transparent .site-header__link {
  color: rgba(255, 255, 255, 0.88);
}

.site-header__link::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: -8px;
  left: 0;
  height: 2px;
  background: var(--site-accent);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.2s ease;
}

.site-header.is-transparent .site-header__link::after {
  background: #fff;
}

.site-header__link:hover,
.site-header__link.is-active {
  color: var(--site-accent-strong);
}

.site-header.is-transparent .site-header__link:hover,
.site-header.is-transparent .site-header__link.is-active {
  color: #fff;
}

.site-header__link:hover::after,
.site-header__link.is-active::after {
  transform: scaleX(1);
}

.site-header__toggle {
  display: none;
  width: 42px;
  height: 42px;
  padding: 8px;
  background: transparent;
  border: 0;
}

.site-header__toggle span {
  display: block;
  width: 100%;
  height: 2px;
  margin: 5px 0;
  background: #24324a;
}

.site-header.is-transparent .site-header__toggle span {
  background: #fff;
}

@media (max-width: 960px) {
  .site-header__toggle {
    display: block;
  }

  .site-header__nav {
    position: absolute;
    top: calc(100% + 1px);
    right: 0;
    left: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 10px 20px 18px;
    background: rgba(255, 255, 255, 0.98);
    border-bottom: 1px solid rgba(10, 32, 75, 0.08);
  }

  .site-header.is-transparent .site-header__nav {
    background: rgba(9, 20, 42, 0.96);
    border-bottom-color: rgba(255, 255, 255, 0.1);
  }

  .site-header__nav.is-open {
    display: flex;
  }

  .site-header__link {
    padding: 14px 0;
  }

  .site-header.is-transparent .site-header__link {
    color: #fff;
  }

  .site-header__link::after {
    display: none;
  }
}
</style>
