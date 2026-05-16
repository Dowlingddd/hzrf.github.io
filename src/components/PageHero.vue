<script setup lang="ts">
defineProps<{
  title: string
  description: string
  image: string
}>()
</script>

<template>
  <section class="page-hero">
    <img class="page-hero__image" :src="image" :alt="title" />
    <div class="page-hero__overlay">
      <div class="site-container page-hero__inner">
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  min-height: 420px;
  overflow: hidden;
}

.page-hero__image {
  display: block;
  width: 100%;
  min-height: 420px;
  object-fit: cover;
}

.page-hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(9, 24, 57, 0.74) 0%, rgba(9, 24, 57, 0.38) 48%, rgba(9, 24, 57, 0.1) 100%);
}

.page-hero__inner {
  display: grid;
  align-content: end;
  min-height: 420px;
  padding-bottom: 56px;
  color: #fff;
}

.page-hero__inner h1 {
  margin: 0 0 16px;
  font-size: clamp(36px, 4vw, 56px);
  line-height: 1.08;
}

.page-hero__inner p {
  max-width: 640px;
  margin: 0;
  font-size: 16px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.84);
}

@media (max-width: 768px) {
  .page-hero,
  .page-hero__image,
  .page-hero__inner {
    min-height: 320px;
  }

  .page-hero__inner {
    padding-bottom: 36px;
  }
}
</style>
