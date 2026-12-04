// 每日目标是此浏览器的个人设置，跨天沿用。首次使用时由用户填写。
export const dailyGoalKey = 'calorie-log.daily-goal'

export function parseGoal(text: string): number | null {
  const value = text.trim()
  if (!/^[1-9]\d{0,4}$/.test(value)) return null
  return Number(value)
}

export function readGoal(): number | null {
  return parseGoal(localStorage.getItem(dailyGoalKey) ?? '')
}

export function writeGoal(goal: number | null) {
  if (goal === null) localStorage.removeItem(dailyGoalKey)
  else localStorage.setItem(dailyGoalKey, String(goal))
}
