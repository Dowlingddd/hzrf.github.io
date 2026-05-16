<script setup lang="ts">
defineProps<{
  items: Array<{ label: string; to: string }>
}>()
</script>

<template>
  <div v-if="items.length" class="sub-nav-tabs">
    <RouterLink v-for="item in items" :key="item.to" :to="item.to" class="sub-nav-tabs__link">
      {{ item.label }}
    </RouterLink>
  </div>
</template>

<style scoped>
.sub-nav-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.sub-nav-tabs__link {
  padding: 12px 18px;
  color: var(--site-text);
  text-decoration: none;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 999px;
  transition: all 0.2s ease;
}

.sub-nav-tabs__link.router-link-active,
.sub-nav-tabs__link:hover {
  color: var(--site-accent-strong);
  background: rgba(194, 38, 47, 0.06);
  border-color: rgba(194, 38, 47, 0.18);
}
</style>
