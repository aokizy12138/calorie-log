<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import DailyGoal from './components/DailyGoal.vue'
import JournalTools from './components/JournalTools.vue'
import MealPhoto from './components/MealPhoto.vue'
import { maxPhotoMiB, PhotoError, preparePhoto } from './services/mealPhoto'
import { commonFoods, foodGroups } from './config/foods'
import { estimatePortion, summarizeEnergy, withKnownNutrients, type FoodEntry, type Nutrients } from './domain/energy'
import { localDay, mealNames, readEntries, saveEntry, type MealEntry, type MealName } from './services/mealStorage'

const entries = ref<MealEntry[]>([])
const meals = computed(() => mealNames.map(name => ({
  name,
  foods: entries.value.filter(entry => entry.meal === name),
})))
const selectedMeal = ref<MealName>('早餐')
const selectedFoodId = ref('')
const selectedFood = computed(() => commonFoods.find(food => food.id === selectedFoodId.value))
const weightInput = ref('')
const portion = computed(() => selectedFood.value
  ? estimatePortion(selectedFood.value, weightInput.value)
  : null)
const foodName = ref('')
const energyInput = ref('')
const summary = computed(() => summarizeEnergy(entries.value))
const maxNameLength = 60
const error = ref('')
const energyError = ref('')
const notice = ref('')

const saving = ref(false)
const loadMessage = ref('')
let readVersion = 0
const shownDay = ref(localDay())
let midnightTimer: number

function describeNutrients(values: Nutrients) {
  return `蛋白质 ${values.protein.toFixed(1)} 克 · 碳水化合物 ${values.carbs.toFixed(1)} 克 · 脂肪 ${values.fat.toFixed(1)} 克`
}

async function refreshToday() {
  const day = localDay()
  const version = ++readVersion
  if (day !== shownDay.value) {
    entries.value = []
    shownDay.value = day
  }
  try {
    const saved = await readEntries(day)
    if (version === readVersion) {
      entries.value = saved.map(withKnownNutrients)
      loadMessage.value = ''
    }
  } catch {
    if (version === readVersion) loadMessage.value = '暂时无法读取餐食记录，请刷新重试。'
  }
}

function scheduleMidnight() {
  const nextDay = new Date()
  nextDay.setHours(24, 0, 0, 0)
  midnightTimer = window.setTimeout(() => {
    void refreshToday()
    scheduleMidnight()
  }, nextDay.getTime() - Date.now())
}

onMounted(() => {
  void refreshToday()
  scheduleMidnight()
  window.addEventListener('focus', refreshToday)
  window.addEventListener('pageshow', refreshToday)
})

onUnmounted(() => {
  window.clearTimeout(midnightTimer)
  window.removeEventListener('focus', refreshToday)
  window.removeEventListener('pageshow', refreshToday)
})

const photo = ref<Blob>()
const preparingPhoto = ref(false)
const photoMessage = ref('')

async function selectPhoto(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  input.value = ''
  photo.value = undefined
  notice.value = ''
  photoMessage.value = ''
  preparingPhoto.value = true
  try {
    photo.value = await preparePhoto(file)
  } catch (error) {
    photoMessage.value = error instanceof PhotoError ? error.message : '照片处理失败，请重新选图。'
  } finally {
    preparingPhoto.value = false
  }
}

async function addFood() {
  if (saving.value || preparingPhoto.value) return
  notice.value = ''
  error.value = ''
  energyError.value = ''
  const meal = meals.value.find(item => item.name === selectedMeal.value)
  if (!meal) {
    error.value = '请选择餐次。'
    return
  }

  let food: FoodEntry
  if (selectedFoodId.value) {
    if (!selectedFood.value || !portion.value) {
      energyError.value = '请填写大于 0 且小于 10000 的克数，最多一位小数。'
      return
    }
    food = { name: selectedFood.value.name, ...portion.value }
  } else {
    const name = foodName.value.trim()
    const energy = energyInput.value.trim()
    if (!name || name.length > maxNameLength) {
      error.value = '请填写 1 至 60 个字符的食物名称。'
      return
    }
    if (energy && !/^\d{1,5}$/.test(energy)) {
      energyError.value = '热量请填 0 至 99999 的整数，也可以留空。'
      return
    }
    food = { name, kcal: energy === '' ? null : Number(energy) }
  }

  saving.value = true
  try {
    const entry: MealEntry = { day: localDay(), meal: meal.name, ...food }
    if (photo.value) entry.photo = photo.value
    await saveEntry(entry)
    photo.value = undefined
    photoMessage.value = ''
    if (selectedFoodId.value) {
      weightInput.value = ''
    } else {
      foodName.value = ''
      energyInput.value = ''
    }
    notice.value = '已保存到' + meal.name
    await refreshToday()
  } catch {
    notice.value = '保存失败，请检查浏览器是否允许存储、空间是否充足，再重试。'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <main class="journal">
    <header>
      <h1>卡路里记录</h1>
      <nav aria-label="页面快捷导航">
        <a href="#entry-title">记一餐</a><a href="#meals-title">三餐记录</a><a href="#tools-title">备份与离线</a>
      </nav>
    </header>

    <form class="entry-form" aria-labelledby="entry-title" @submit.prevent="addFood">
      <h2 id="entry-title">记一餐</h2>
      <label for="meal">餐次</label>
      <select :disabled="saving" id="meal" v-model="selectedMeal">
        <option v-for="meal in meals" :key="meal.name">{{ meal.name }}</option>
      </select>
      <label for="catalog">选择食物</label>
      <select id="catalog" v-model="selectedFoodId" :disabled="saving"
        @change="energyError = ''; error = ''; notice = ''">
        <option value="">手动填写</option>
        <optgroup v-for="group in foodGroups" :key="group.name" :label="group.name">
          <option v-for="food in group.foods" :key="food.id" :value="food.id">{{ food.name }}</option>
        </optgroup>
      </select>
      <template v-if="selectedFood">
        <details v-if="selectedFood.recipe" :key="selectedFood.id">
          <summary>参考配方 · {{ selectedFood.recipe.grams }} 克一份</summary>
          <p>{{ selectedFood.recipe.composition }}。</p>
          <p>按上面配料估算。额外的油和酱汁请单独记录；配料差异较大时，可以逐项录入。</p>
          <p v-if="selectedFood.recipe.inspiration">搭配灵感来自
            <a :href="selectedFood.recipe.inspiration.url" target="_blank" rel="noopener noreferrer">{{ selectedFood.recipe.inspiration.author }} 的食谱</a>。克数为本项目参考配方。
          </p>
        </details>
        <label for="grams">吃了多少克（可食部分）</label>
        <input id="grams" v-model="weightInput" inputmode="decimal" :disabled="saving"
          :aria-invalid="Boolean(energyError)" aria-describedby="portion-note entry-feedback"
          @input="energyError = ''; notice = ''" />
        <p id="portion-note">每 100 克约 {{ Math.round(selectedFood.kcalPer100g) }} kcal<span v-if="portion">，这份约 {{ portion.kcal }} kcal</span>。</p>
        <p v-if="portion">{{ describeNutrients(portion.nutrients) }}</p>
        <p v-if="selectedFood.fdcId"><a :href="`https://fdc.nal.usda.gov/food-details/${selectedFood.fdcId}/nutrients`" target="_blank" rel="noopener noreferrer">查看这项食材的 USDA 数据</a></p>
        <p>估算值，仅供参考，不构成医疗或营养建议。</p>
      </template>
      <template v-else>
        <label for="food">食物名称</label>
        <input :disabled="saving" id="food" v-model="foodName" :maxlength="maxNameLength"
          placeholder="例如：番茄炒蛋" :aria-invalid="Boolean(error)"
          aria-describedby="entry-feedback" @input="error = ''; notice = ''" />
        <label for="energy">这份食物的热量（kcal，选填）</label>
        <input :disabled="saving" id="energy" v-model="energyInput" inputmode="numeric"
          :aria-invalid="Boolean(energyError)" aria-describedby="entry-feedback"
          @input="energyError = ''; notice = ''" />
      </template>
      <label for="photo">餐食照片（选填）</label>
      <input id="photo" type="file" accept="image/*" :disabled="saving || preparingPhoto"
        aria-describedby="photo-help photo-status" @change="selectPhoto" />
      <p id="photo-help">单张最多 {{ maxPhotoMiB }} MB。照片仅供留档，看图估重可能有误差；估算请填写实际分量。</p>
      <p id="photo-status" aria-live="polite">{{ preparingPhoto ? '正在处理照片…' : photoMessage }}</p>
      <template v-if="photo">
        <MealPhoto :photo="photo" alt="待保存的餐食照片" />
        <button type="button" :disabled="saving" @click="photo = undefined">移除待保存照片</button>
      </template>
      <button type="submit" :disabled="saving || preparingPhoto">{{ saving ? '正在保存…' : '添加记录' }}</button>
      <p id="entry-feedback" aria-live="polite">{{ error || energyError || notice }}</p>
    </form>

    <div class="review">
      <section aria-labelledby="meals-title">
        <h2 id="meals-title">今日三餐 <time :datetime="shownDay">{{ shownDay }}</time></h2>
        <p class="session-note">记录保存在这台设备的当前浏览器中。清理网站数据或浏览器自动清理后，记录可能丢失。</p>
        <p v-if="loadMessage" role="alert">{{ loadMessage }}</p>
        <ul v-else>
          <li v-for="meal in meals" :key="meal.name">
            <strong>{{ meal.name }}</strong>
            <span v-if="!meal.foods.length">暂无记录</span>
            <div v-else class="food-list">
              <span v-for="(food, index) in meal.foods" :key="index">
                {{ food.name }}<template v-if="food.grams !== undefined"> {{ food.grams }} 克</template> · {{ food.kcal === null ? '热量未填' : food.kcal + ' kcal' }}
                <br />{{ food.nutrients ? describeNutrients(food.nutrients) : '主要营养未知' }}
                <MealPhoto v-if="food.photo" :photo="food.photo" :alt="food.name + '的留档照片'" />
              </span>
            </div>
          </li>
        </ul>
      </section>

      <section v-if="!loadMessage" class="energy-summary" aria-labelledby="energy-title">
        <h2 id="energy-title">今日已记录热量</h2>
        <strong v-if="summary.knownCount">{{ summary.totalKcal }} kcal</strong>
        <span v-else>暂无热量数据</span>
        <p v-if="summary.missingCount">还有 {{ summary.missingCount }} 项未填热量。</p>
        <DailyGoal :total-kcal="summary.totalKcal" :known-count="summary.knownCount"
          :missing-count="summary.missingCount" :has-dinner="entries.some(entry => entry.meal === '晚餐')" />
        <h3>今日已知主要营养</h3>
        <p v-if="summary.nutrientCount">{{ describeNutrients(summary.nutrients) }}</p>
        <p v-else>暂无主要营养数据。</p>
        <p v-if="entries.length > summary.nutrientCount">有 {{ entries.length - summary.nutrientCount }} 项主要营养未知。</p>
        <p>估算值，仅供参考，不构成医疗或营养建议。</p>
      </section>
    </div>
    <JournalTools />
  </main>
</template>
