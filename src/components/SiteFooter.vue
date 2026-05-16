<script setup lang="ts">
import { contactItems, footerDescription, footerLogo, navLinks, siteName } from '../data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="site-container site-footer__top">
      <div class="site-footer__brand">
        <img :src="footerLogo" :alt="siteName" />
        <p>{{ footerDescription }}</p>
      </div>

      <div class="site-footer__links">
        <h3>站点导航</h3>
        <RouterLink v-for="item in navLinks" :key="item.to" :to="item.to">
          {{ item.label }}
        </RouterLink>
      </div>

      <div class="site-footer__contact">
        <h3>联系我们</h3>
        <p v-for="item in contactItems" :key="item.label">
          <strong>{{ item.label }}</strong>
          <span>{{ item.value }}</span>
        </p>
      </div>
    </div>

    <div class="site-container site-footer__bottom">
      <span>Copyright © {{ new Date().getFullYear() }} {{ siteName }}</span>
      <span>All rights reserved</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 0;
  color: rgba(255, 255, 255, 0.82);
  background: linear-gradient(180deg, #0d1c3c 0%, #101d33 100%);
}

.site-footer__top {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 1fr;
  gap: 40px;
  padding-top: 64px;
  padding-bottom: 44px;
}

.site-footer__brand img {
  display: block;
  height: 42px;
  margin-bottom: 20px;
}

.site-footer__brand p,
.site-footer__contact p {
  margin: 0;
  font-size: 14px;
  line-height: 1.9;
}

.site-footer h3 {
  margin: 0 0 18px;
  color: #fff;
  font-size: 18px;
}

.site-footer__links {
  display: grid;
  align-content: start;
  gap: 14px;
}

.site-footer__links a {
  color: rgba(255, 255, 255, 0.82);
  text-decoration: none;
}

.site-footer__contact {
  display: grid;
  align-content: start;
  gap: 12px;
}

.site-footer__contact strong,
.site-footer__bottom {
  color: #fff;
}

.site-footer__contact span {
  display: block;
  color: rgba(255, 255, 255, 0.72);
}

.site-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 18px;
  padding-bottom: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 13px;
}

@media (max-width: 960px) {
  .site-footer__top {
    grid-template-columns: 1fr;
    padding-top: 48px;
  }

  .site-footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
