<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { mealAdvice } from '../domain/mealAdvice'
import { dailyGoalKey, parseGoal, readGoal, writeGoal } from '../services/dailyGoal'

const props = defineProps<{ totalKcal: number; knownCount: number; missingCount: number; hasDinner: boolean }>()
const goal = ref<number | null>(null)
const draft = ref('')
const feedback = ref('')
const invalid = ref(false)

const comparison = computed(() => {
  if (goal.value === null) return '尚未设置每日目标。'
  if (!props.knownCount) return '记录至少一项热量后，就能和目标对比。'
  const difference = props.totalKcal - goal.value
  if (difference === 0) return '已记录热量与目标相同。'
  return `已记录热量比目标${difference > 0 ? '高' : '低'} ${Math.abs(difference)} kcal。`
})

function loadGoal() {
  try {
    goal.value = readGoal()
    draft.value = goal.value?.toString() ?? ''
    invalid.value = false
    feedback.value = ''
  } catch {
    feedback.value = '无法读取每日目标，请检查浏览器的存储设置。'
  }
}

function saveGoal() {
  const value = parseGoal(draft.value)
  invalid.value = draft.value.trim() !== '' && value === null
  if (invalid.value) {
    feedback.value = '请输入 1 至 99999 的整数，或留空后保存以清除目标。'
    return
  }
  try {
    writeGoal(value)
    goal.value = value
    draft.value = value?.toString() ?? ''
    feedback.value = value === null ? '已清除目标。' : '已保存目标。'
  } catch {
    feedback.value = '目标保存失败，请检查浏览器的存储设置后重试。'
  }
}

function syncGoal(event: StorageEvent) {
  if (event.key === dailyGoalKey || event.key === null) loadGoal()
}

onMounted(() => {
  loadGoal()
  window.addEventListener('storage', syncGoal)
})
onUnmounted(() => window.removeEventListener('storage', syncGoal))
</script>

<template>
  <form aria-labelledby="goal-title" @submit.prevent="saveGoal">
    <h3 id="goal-title">每日目标对比</h3>
    <p v-if="goal !== null">当前目标 {{ goal }} kcal</p>
    <p>{{ comparison }}</p>
    <p v-if="goal !== null && missingCount">有 {{ missingCount }} 项热量未知，对比只计入已填热量。</p>
    <label for="daily-goal">每日目标（kcal）</label>
    <input id="daily-goal" v-model="draft" inputmode="numeric" :aria-invalid="invalid"
      aria-describedby="goal-help goal-feedback" @input="feedback = ''; invalid = false" />
    <p id="goal-help">目标在本浏览器内沿用。留空后保存可清除。</p>
    <button type="submit">保存目标</button>
    <p id="goal-feedback" aria-live="polite">{{ feedback }}</p>
  </form>
  <section aria-labelledby="advice-title">
    <h3 id="advice-title">{{ hasDinner ? '明天的建议' : '下一餐建议' }}</h3>
    <p>{{ mealAdvice(props, goal) }}</p>
  </section>
</template>

<style scoped>
form { margin-block: 1rem; }
h3 { margin: 0; }
</style>
