import { ingredients } from './ingredients'

type Ingredient = (typeof ingredients)[keyof typeof ingredients]
type Portion = [ingredient: Ingredient, grams: number]
type Inspiration = { author: string; url: string }

interface CatalogFood {
  id: string
  group: string
  name: string
  kcalPer100g: number
  nutrientsPer100g: Ingredient['nutrientsPer100g']
  fdcId?: number
  recipe?: { grams: number; composition: string; inspiration?: Inspiration }
}

// 组合餐按装盘时的可食重量计算。干燕麦、奇亚籽按拌入前的干重计，牛奶也计入总重。
function makeMeal(id: string, name: string, portions: Portion[], inspiration?: Inspiration): CatalogFood {
  const grams = portions.reduce((sum, [, weight]) => sum + weight, 0)
  const nutrientsPer100g = { protein: 0, carbs: 0, fat: 0 }
  let kcalPer100g = 0
  for (const [food, weight] of portions) {
    const share = weight / grams
    kcalPer100g += food.kcalPer100g * share
    nutrientsPer100g.protein += food.nutrientsPer100g.protein * share
    nutrientsPer100g.carbs += food.nutrientsPer100g.carbs * share
    nutrientsPer100g.fat += food.nutrientsPer100g.fat * share
  }
  const composition = portions.map(([food, weight]) => `${food.name} ${weight} 克`).join('、')
  return { id, name, group: '轻食与健身餐', kcalPer100g, nutrientsPer100g, recipe: { grams, composition, inspiration } }
}

const {
  brownRice, chicken, broccoli, oil, rice, salmon, lemon, tuna, chickpeas, cucumber, tomato,
  oats, yogurt, banana, chia, milk, sweetPotato, edamame, lettuce, avocado, quinoa, tofu,
  soy, bread, egg, blueberries, almond, shrimp, pasta,
} = ingredients

const meals = [
  makeMeal('chicken-brown-rice', '鸡胸西兰花糙米便当', [
    [brownRice, 150], [chicken, 100], [broccoli, 100], [oil, 5],
  ], { author: 'Fit Men Cook', url: 'https://fitmencook.com/recipes/worlds-tastiest-chicken-brown-rice-broccoli-meal-prep/' }),
  makeMeal('salmon-rice', '柠檬三文鱼蔬菜饭', [
    [rice, 150], [salmon, 100], [broccoli, 80], [lemon, 10], [oil, 3],
  ], { author: 'Fit Men Cook', url: 'https://fitmencook.com/recipes/high-protein-salmon-rice-bowl-meal-prep/' }),
  makeMeal('tuna-chickpea', '金枪鱼鹰嘴豆沙拉', [
    [tuna, 80], [chickpeas, 100], [cucumber, 60], [tomato, 60], [lemon, 10], [oil, 5],
  ], { author: 'The Body Coach', url: 'https://www.thebodycoach.com/recipes/quick-tuna-and-chickpea-salad/' }),
  makeMeal('banana-oats', '香蕉酸奶隔夜燕麦', [
    [oats, 40], [yogurt, 80], [milk, 80], [banana, 60], [chia, 5],
  ], { author: 'Fit Foodie Finds', url: 'https://fitfoodiefinds.com/banana-overnight-oats/' }),
  makeMeal('sweet-potato-chicken', '红薯毛豆鸡胸便当', [
    [sweetPotato, 150], [chicken, 100], [edamame, 60], [yogurt, 25], [oil, 3],
  ], { author: '绮绮的厨房纪录', url: 'https://cookpad.com/tw/食譜/25026290' }),
  makeMeal('chicken-avocado', '牛油果鸡胸生菜沙拉', [
    [chicken, 90], [avocado, 50], [lettuce, 70], [tomato, 60], [lemon, 10], [oil, 5],
  ]),
  makeMeal('tofu-quinoa', '豆腐毛豆藜麦碗', [
    [quinoa, 120], [tofu, 100], [edamame, 50], [cucumber, 50], [soy, 5], [oil, 3],
  ]),
  makeMeal('egg-sandwich', '酸奶鸡蛋全麦三明治', [
    [bread, 60], [egg, 50], [yogurt, 20], [lettuce, 15], [tomato, 30],
  ]),
  makeMeal('berry-yogurt', '蓝莓杏仁希腊酸奶杯', [
    [yogurt, 150], [blueberries, 60], [almond, 10],
  ]),
  makeMeal('shrimp-pasta', '鲜虾番茄全麦意面沙拉', [
    [pasta, 140], [shrimp, 90], [tomato, 70], [lemon, 10], [oil, 5],
  ]),
]

export const commonFoods: CatalogFood[] = [...meals, ...Object.values(ingredients)]
export const foodGroups = Array.from(new Set(commonFoods.map(food => food.group)), name => ({
  name,
  foods: commonFoods.filter(food => food.group === name),
}))
