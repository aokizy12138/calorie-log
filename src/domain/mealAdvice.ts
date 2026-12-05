interface AdviceInput {
  totalKcal: number
  knownCount: number
  missingCount: number
}

export function mealAdvice(day: AdviceInput, goal: number | null): string {
  if (day.missingCount > 0) {
    return '今天还有食物未填热量。下次记餐时，可以从食物表选食物并填克数，让当天的估算更完整。'
  }
  if (day.knownCount === 0) {
    return '从一顿实际吃过的饭开始：选餐次，记下食物和分量。'
  }
  if (goal === null) {
    return '搭配餐食时，可以从主食、蔬菜和蛋白质食物各选一样，例如米饭、青菜和豆腐。'
  }
  if (day.totalKcal > goal) {
    return '安排餐食时仍可按平常节奏进餐。如果想了解差额来自哪里，可以先回看饮料、酱料和烹调用油的分量。'
  }
  if (day.totalKcal === goal) {
    return '可以回看哪一餐让你觉得饱足、搭配也合适，把喜欢的搭配留给下一次。'
  }
  return '安排下一顿时，可以结合饥饿感选择分量，搭配主食、蔬菜和蛋白质食物。'
}
