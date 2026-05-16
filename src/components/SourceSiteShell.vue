<template>
  <div class="source-site-shell">
    <SiteHeader />
    <main>
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import SiteFooter from './SiteFooter.vue'
import SiteHeader from './SiteHeader.vue'
</script>

<style scoped>
.source-site-shell {
  min-height: 100vh;
  background: #fff;
}
</style>
