<script setup lang="ts">
import { ref } from 'vue'

const mealNames = ['早餐', '午餐', '晚餐'] as const
type MealName = (typeof mealNames)[number]

const meals = ref(mealNames.map(name => ({ name, foods: [] as string[] })))
const selectedMeal = ref<MealName>('早餐')
const foodName = ref('')
const maxNameLength = 60
const error = ref('')
const notice = ref('')

function addFood() {
  notice.value = ''
  const name = foodName.value.trim()
  const meal = meals.value.find(item => item.name === selectedMeal.value)

  if (!meal || !name || name.length > maxNameLength) {
    error.value = '请选择餐次，填写 1 至 60 个字符的食物名称。'
    return
  }

  meal.foods.push(name)
  foodName.value = ''
  error.value = ''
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
      <button type="submit">添加记录</button>
      <p id="entry-feedback" aria-live="polite">{{ error || notice }}</p>
    </form>

    <section aria-labelledby="meals-title">
      <h2 id="meals-title">今日三餐</h2>
      <p class="session-note">当前记录仅在本页保留，刷新后会清空。</p>
      <ul>
        <li v-for="meal in meals" :key="meal.name">
          <strong>{{ meal.name }}</strong>
          <span>{{ meal.foods.join('、') || '暂无记录' }}</span>
        </li>
      </ul>
    </section>
  </main>
</template>
