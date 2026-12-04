<script setup lang="ts">
import { computed, ref } from 'vue'
import { summarizeEnergy, type FoodEntry } from './domain/energy'

const mealNames = ['早餐', '午餐', '晚餐'] as const
type MealName = (typeof mealNames)[number]

const meals = ref(mealNames.map(name => ({ name, foods: [] as FoodEntry[] })))
const selectedMeal = ref<MealName>('早餐')
const foodName = ref('')
const energyInput = ref('')
const summary = computed(() => summarizeEnergy(meals.value.flatMap(meal => meal.foods)))
const maxNameLength = 60
const error = ref('')
const energyError = ref('')
const notice = ref('')

function addFood() {
  notice.value = ''
  error.value = ''
  energyError.value = ''
  const name = foodName.value.trim()
  const meal = meals.value.find(item => item.name === selectedMeal.value)

  if (!meal || !name || name.length > maxNameLength) {
    error.value = '请选择餐次，填写 1 至 60 个字符的食物名称。'
    return
  }

  const energy = energyInput.value.trim()
  if (energy && !/^\d{1,5}$/.test(energy)) {
    energyError.value = '热量请填 0 至 99999 的整数，也可以留空。'
    return
  }

  meal.foods.push({ name, kcal: energy === '' ? null : Number(energy) })
  energyInput.value = ''
  foodName.value = ''
  notice.value = '已添加到' + meal.name
}
</script>

<template>
  <main class="journal">
    <header>
      <h1>卡路里记录</h1>
      <p>按早、午、晚餐整理一天的饮食。</p>
    </header>

    <form aria-labelledby="entry-title" @submit.prevent="addFood">
      <h2 id="entry-title">记一餐</h2>
      <label for="meal">餐次</label>
      <select id="meal" v-model="selectedMeal">
        <option v-for="meal in meals" :key="meal.name">{{ meal.name }}</option>
      </select>
      <label for="food">食物名称</label>
      <input id="food" v-model="foodName" :maxlength="maxNameLength"
        placeholder="例如：番茄炒蛋" :aria-invalid="Boolean(error)"
        aria-describedby="entry-feedback" @input="error = ''; notice = ''" />
      <label for="energy">这份食物的热量（kcal，选填）</label>
      <input id="energy" v-model="energyInput" inputmode="numeric"
        :aria-invalid="Boolean(energyError)" aria-describedby="entry-feedback"
        @input="energyError = ''; notice = ''" />
      <button type="submit">添加记录</button>
      <p id="entry-feedback" aria-live="polite">{{ error || energyError || notice }}</p>
    </form>

    <section aria-labelledby="meals-title">
      <h2 id="meals-title">今日三餐</h2>
      <p class="session-note">当前记录仅在本页保留，刷新后会清空。</p>
      <ul>
        <li v-for="meal in meals" :key="meal.name">
          <strong>{{ meal.name }}</strong>
          <span v-if="!meal.foods.length">暂无记录</span>
          <div v-else class="food-list">
            <span v-for="(food, index) in meal.foods" :key="index">
              {{ food.name }} · {{ food.kcal === null ? '热量未填' : food.kcal + ' kcal' }}
            </span>
          </div>
        </li>
      </ul>
    </section>

    <section class="energy-summary" aria-labelledby="energy-title">
      <h2 id="energy-title">今日已填热量</h2>
      <strong v-if="summary.knownCount">{{ summary.totalKcal }} kcal</strong>
      <span v-else>暂无热量数据</span>
      <p v-if="summary.missingCount">还有 {{ summary.missingCount }} 项未填热量。</p>
      <p>估算值，仅供参考，不构成医疗或营养建议。</p>
    </section>
  </main>
</template>
