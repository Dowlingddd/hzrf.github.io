<script setup lang="ts">
const props = defineProps<{
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  change: [page: number]
}>()

function go(page: number) {
  if (page < 1 || page > props.totalPages || page === props.page) {
    return
  }

  emit('change', page)
}
</script>

<template>
  <div v-if="totalPages > 1" class="simple-pagination">
    <button type="button" :disabled="page <= 1" @click="go(page - 1)">上一页</button>
    <span>第 {{ page }} / {{ totalPages }} 页</span>
    <button type="button" :disabled="page >= totalPages" @click="go(page + 1)">下一页</button>
  </div>
</template>

<style scoped>
.simple-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 36px;
}

.simple-pagination button {
  min-width: 110px;
  min-height: 44px;
  padding: 0 20px;
  color: var(--site-text-strong);
  background: #fff;
  border: 1px solid var(--site-border);
  border-radius: 999px;
}

.simple-pagination button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.simple-pagination span {
  color: var(--site-text);
  font-size: 14px;
}
</style>
