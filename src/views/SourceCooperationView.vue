<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'

import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SourceSiteShell from '../components/SourceSiteShell.vue'
import { cooperationPage } from '../data/pageContent'
import { siteName } from '../data/site'

const form = reactive({
  name: '',
  companyName: '',
  phone: '',
  source: '',
  email: '',
  address: '',
  brand: '',
  terminal: '',
  cooperation: [] as string[],
  area: [] as string[],
})

const submitMessage = ref('')

function submitForm() {
  const phoneReg = /^(?:(?:\+|00)86)?1(?:(?:3[\d])|(?:4[5-79])|(?:5[0-35-9])|(?:6[5-7])|(?:7[0-8])|(?:8[\d])|(?:9[189]))\d{8}$/

  if (!form.name || !form.companyName || !form.phone || !form.source || !form.cooperation.length || !form.area.length) {
    submitMessage.value = cooperationPage.requiredMessage
    return
  }

  if (!phoneReg.test(form.phone)) {
    submitMessage.value = cooperationPage.invalidPhoneMessage
    return
  }

  submitMessage.value = cooperationPage.successMessage
}

onMounted(() => {
  document.title = `${siteName} - ${cooperationPage.hero.title}`
})
</script>

<template>
  <SourceSiteShell>
    <PageHero :title="cooperationPage.hero.title" :description="cooperationPage.hero.description" :image="cooperationPage.hero.image" />

    <section class="site-section">
      <div class="site-container source-coop__top">
        <BreadcrumbTrail :items="cooperationPage.breadcrumbs" :current="cooperationPage.currentLabel" />
      </div>

      <div class="site-container source-coop__panel">
        <SectionHeading
          :eyebrow="cooperationPage.sectionHeading.eyebrow"
          :title="cooperationPage.sectionHeading.title"
          :description="cooperationPage.sectionHeading.description"
        />

        <form class="source-coop__form" @submit.prevent="submitForm">
          <label><span>{{ cooperationPage.fields.name.label }}</span><input v-model="form.name" type="text" :placeholder="cooperationPage.fields.name.placeholder" /></label>
          <label><span>{{ cooperationPage.fields.companyName.label }}</span><input v-model="form.companyName" type="text" :placeholder="cooperationPage.fields.companyName.placeholder" /></label>
          <label><span>{{ cooperationPage.fields.phone.label }}</span><input v-model="form.phone" type="tel" :placeholder="cooperationPage.fields.phone.placeholder" /></label>
          <label>
            <span>{{ cooperationPage.fields.source.label }}</span>
            <select v-model="form.source">
              <option value="">{{ cooperationPage.fields.source.placeholder }}</option>
              <option v-for="item in cooperationPage.sourceOptions" :key="item.value" :value="item.value">{{ item.label }}</option>
            </select>
          </label>
          <label><span>{{ cooperationPage.fields.email.label }}</span><input v-model="form.email" type="email" :placeholder="cooperationPage.fields.email.placeholder" /></label>
          <label><span>{{ cooperationPage.fields.address.label }}</span><input v-model="form.address" type="text" :placeholder="cooperationPage.fields.address.placeholder" /></label>
          <label><span>{{ cooperationPage.fields.brand.label }}</span><input v-model="form.brand" type="text" :placeholder="cooperationPage.fields.brand.placeholder" /></label>
          <label><span>{{ cooperationPage.fields.terminal.label }}</span><input v-model="form.terminal" type="text" :placeholder="cooperationPage.fields.terminal.placeholder" /></label>

          <fieldset>
            <legend>合作渠道</legend>
            <label v-for="item in cooperationPage.cooperationOptions" :key="item.value" class="source-coop__check">
              <input v-model="form.cooperation" type="checkbox" :value="item.value" />
              <span>{{ item.label }}</span>
            </label>
          </fieldset>

          <fieldset>
            <legend>经营区域</legend>
            <label v-for="item in cooperationPage.areaOptions" :key="item.value" class="source-coop__check">
              <input v-model="form.area" type="checkbox" :value="item.value" />
              <span>{{ item.label }}</span>
            </label>
          </fieldset>

          <button type="submit" class="site-button site-button-solid">提交合作信息</button>
          <p v-if="submitMessage" class="source-coop__message">{{ submitMessage }}</p>
        </form>
      </div>
    </section>
  </SourceSiteShell>
</template>

<style scoped>
.source-coop__top {
  margin-bottom: 28px;
}

.source-coop__panel {
  padding: 32px;
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 28px;
  box-shadow: var(--site-shadow);
}

.source-coop__form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.source-coop__form label,
.source-coop__form fieldset {
  display: grid;
  gap: 8px;
}

.source-coop__form span,
.source-coop__form legend {
  color: var(--site-text-strong);
}

.source-coop__form input,
.source-coop__form select {
  width: 100%;
  min-height: 48px;
  padding: 0 16px;
  color: var(--site-text-strong);
  background: #f7f8fb;
  border: 1px solid var(--site-border);
  border-radius: 14px;
}

.source-coop__form fieldset {
  grid-column: 1 / -1;
  padding: 18px;
  background: #f7f8fb;
  border: 1px solid var(--site-border);
  border-radius: 18px;
}

.source-coop__check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-right: 16px;
  margin-bottom: 10px;
}

.source-coop__check input {
  width: 16px;
  min-height: 16px;
  padding: 0;
}

.source-coop__message {
  grid-column: 1 / -1;
  margin: 0;
  color: var(--site-accent-strong);
}

@media (max-width: 768px) {
  .source-coop__form {
    grid-template-columns: 1fr;
  }
}
</style>
