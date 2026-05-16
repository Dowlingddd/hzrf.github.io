<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}>()
</script>

<template>
  <header class="section-heading" :class="`is-${align ?? 'left'}`">
    <p v-if="eyebrow" class="section-heading__eyebrow">{{ eyebrow }}</p>
    <h2 class="section-heading__title">{{ title }}</h2>
    <p v-if="description" class="section-heading__description">{{ description }}</p>
  </header>
</template>

<style scoped>
.section-heading {
  display: grid;
  gap: 12px;
  margin-bottom: 32px;
}

.section-heading.is-center {
  justify-items: center;
  text-align: center;
}

.section-heading__eyebrow {
  margin: 0;
  color: var(--site-accent);
  font-size: 13px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.section-heading__title {
  margin: 0;
  color: var(--site-text-strong);
  font-size: clamp(28px, 3vw, 42px);
  line-height: 1.15;
}

.section-heading__description {
  max-width: 720px;
  margin: 0;
  color: var(--site-text);
  font-size: 15px;
  line-height: 1.8;
}
</style>
