import { commonFoods } from '../config/foods'

export interface Nutrients {
  protein: number
  carbs: number
  fat: number
}

export interface FoodEntry {
  name: string
  kcal: number | null
  grams?: number
  nutrients?: Nutrients
}

function portionNutrients(per100g: Nutrients, grams: number): Nutrients {
  const scale = grams / 100
  return { protein: per100g.protein * scale, carbs: per100g.carbs * scale, fat: per100g.fat * scale }
}

// 旧版食物表记录只有名称和克数，按原来的食物名称补算，手填记录保持未知。
export function withKnownNutrients<T extends FoodEntry>(entry: T): T {
  if (entry.nutrients || entry.grams === undefined) return entry
  const food = commonFoods.find(item => item.name === entry.name)
  if (!food) return entry
  return { ...entry, nutrients: portionNutrients(food.nutrientsPer100g, entry.grams) }
}

export function estimatePortion(food: (typeof commonFoods)[number], weightInput: string) {
  const text = weightInput.trim()
  if (!/^\d{1,4}(?:\.\d)?$/.test(text)) return null
  const grams = Number(text)
  if (grams <= 0) return null
  return {
    grams,
    kcal: Math.round(food.kcalPer100g * grams / 100),
    nutrients: portionNutrients(food.nutrientsPer100g, grams),
  }
}

export function summarizeEnergy(foods: FoodEntry[]) {
  const nutrients: Nutrients = { protein: 0, carbs: 0, fat: 0 }
  let nutrientCount = 0
  let totalKcal = 0
  let knownCount = 0

  for (const food of foods) {
    if (food.nutrients) {
      nutrients.protein += food.nutrients.protein
      nutrients.carbs += food.nutrients.carbs
      nutrients.fat += food.nutrients.fat
      nutrientCount += 1
    }
    if (food.kcal !== null) {
      totalKcal += food.kcal
      knownCount += 1
    }
  }

  return { totalKcal, knownCount, missingCount: foods.length - knownCount, nutrients, nutrientCount }
}
