<script setup lang="ts">
type Crumb = {
  label: string
  to?: string
}

defineProps<{
  items: Crumb[]
  current?: string
}>()
</script>

<template>
  <nav class="breadcrumb-trail" aria-label="breadcrumb">
    <RouterLink v-for="item in items" :key="`${item.label}-${item.to}`" :to="item.to || '/'" class="breadcrumb-trail__link">
      {{ item.label }}
    </RouterLink>
    <span v-if="current" class="breadcrumb-trail__current">{{ current }}</span>
  </nav>
</template>

<style scoped>
.breadcrumb-trail {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: #66758b;
  font-size: 14px;
}

.breadcrumb-trail__link {
  text-decoration: none;
}

.breadcrumb-trail__link::after {
  content: '/';
  margin-left: 10px;
  color: #a6b0be;
}

.breadcrumb-trail__current {
  color: var(--site-text-strong);
}
</style>
