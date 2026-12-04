export interface FoodEntry {
  name: string
  kcal: number | null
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
