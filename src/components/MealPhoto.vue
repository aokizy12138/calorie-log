<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ photo: Blob; alt: string }>()
const src = ref('')

// 只在照片显示期间保留临时地址；重新打开页面时从已保存的照片生成新地址。
watch(() => props.photo, (photo, _, onCleanup) => {
  const url = URL.createObjectURL(photo)
  src.value = url
  onCleanup(() => URL.revokeObjectURL(url))
}, { immediate: true })
</script>

<template>
  <img class="meal-photo" :src="src" :alt="alt" loading="lazy" />
</template>

<style scoped>
.meal-photo {
  display: block;
  max-width: min(100%, 15rem);
  max-height: 12rem;
  object-fit: contain;
  border-radius: 0.5rem;
  margin-block: 0.5rem;
}
</style>
