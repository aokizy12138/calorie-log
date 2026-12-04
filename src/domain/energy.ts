export interface FoodEntry {
  name: string
  kcal: number | null
  grams?: number
}

export function estimatePortion(kcalPer100g: number, weightInput: string) {
  const text = weightInput.trim()
  if (!/^\d{1,4}(?:\.\d)?$/.test(text)) return null
  const grams = Number(text)
  if (grams <= 0) return null
  return { grams, kcal: Math.round(kcalPer100g * grams / 100) }
}

export function summarizeEnergy(foods: FoodEntry[]) {
  let totalKcal = 0
  let knownCount = 0

  for (const food of foods) {
    if (food.kcal !== null) {
      totalKcal += food.kcal
      knownCount += 1
    }
  }

  return { totalKcal, knownCount, missingCount: foods.length - knownCount }
}
