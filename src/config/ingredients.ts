// USDA SR Legacy（2018-04）。id 是旧版 NDB 编号，fdcId 可查阅原始记录。
// 每 100 克可食部分：能量为 kcal，蛋白质、碳水化合物、脂肪为克。
export const ingredients = {
  rice: {
    id: '20045', fdcId: 168878, group: '主食与薯类', name: '熟白米饭（长粒）',
    kcalPer100g: 130, nutrientsPer100g: { protein: 2.69, carbs: 28.17, fat: 0.28 },
  },
  brownRice: {
    id: '20037', fdcId: 169704, group: '主食与薯类', name: '熟糙米饭（长粒）',
    kcalPer100g: 123, nutrientsPer100g: { protein: 2.74, carbs: 25.58, fat: 0.97 },
  },
  quinoa: {
    id: '20137', fdcId: 168917, group: '主食与薯类', name: '藜麦（熟）',
    kcalPer100g: 120, nutrientsPer100g: { protein: 4.4, carbs: 21.3, fat: 1.92 },
  },
  pasta: {
    id: '20125', fdcId: 168910, group: '主食与薯类', name: '全麦意面（水煮）',
    kcalPer100g: 149, nutrientsPer100g: { protein: 5.99, carbs: 30.07, fat: 1.71 },
  },
  sweetPotato: {
    id: '11508', fdcId: 168483, group: '主食与薯类', name: '烤红薯（去皮）',
    kcalPer100g: 90, nutrientsPer100g: { protein: 2.01, carbs: 20.71, fat: 0.15 },
  },
  potato: {
    id: '11365', fdcId: 170438, group: '主食与薯类', name: '水煮土豆（去皮）',
    kcalPer100g: 87, nutrientsPer100g: { protein: 1.87, carbs: 20.13, fat: 0.1 },
  },
  corn: {
    id: '11168', fdcId: 169999, group: '主食与薯类', name: '水煮甜玉米粒',
    kcalPer100g: 96, nutrientsPer100g: { protein: 3.41, carbs: 20.98, fat: 1.5 },
  },
  bread: {
    id: '18075', fdcId: 172688, group: '主食与薯类', name: '全麦面包',
    kcalPer100g: 252, nutrientsPer100g: { protein: 12.45, carbs: 42.71, fat: 3.5 },
  },
  oats: {
    id: '08120', fdcId: 173904, group: '主食与薯类', name: '原味燕麦片（干重）',
    kcalPer100g: 379, nutrientsPer100g: { protein: 13.15, carbs: 67.7, fat: 6.52 },
  },
  egg: {
    id: '01129', fdcId: 173424, group: '肉蛋鱼虾', name: '水煮鸡蛋（去壳）',
    kcalPer100g: 155, nutrientsPer100g: { protein: 12.58, carbs: 1.12, fat: 10.61 },
  },
  chicken: {
    id: '05064', fdcId: 171477, group: '肉蛋鱼虾', name: '烤鸡胸肉（去皮）',
    kcalPer100g: 165, nutrientsPer100g: { protein: 31.02, carbs: 0, fat: 3.57 },
  },
  salmon: {
    id: '15237', fdcId: 175168, group: '肉蛋鱼虾', name: '熟三文鱼（养殖大西洋鲑，烤制）',
    kcalPer100g: 206, nutrientsPer100g: { protein: 22.1, carbs: 0, fat: 12.35 },
  },
  tuna: {
    id: '15121', fdcId: 173709, group: '肉蛋鱼虾', name: '水浸金枪鱼罐头（沥干）',
    kcalPer100g: 86, nutrientsPer100g: { protein: 19.44, carbs: 0, fat: 0.96 },
  },
  shrimp: {
    id: '15271', fdcId: 175180, group: '肉蛋鱼虾', name: '熟虾仁',
    kcalPer100g: 99, nutrientsPer100g: { protein: 23.98, carbs: 0.2, fat: 0.28 },
  },
  tofu: {
    id: '16426', fdcId: 172475, group: '豆类与乳品', name: '硬豆腐（硫酸钙凝固，原味）',
    kcalPer100g: 144, nutrientsPer100g: { protein: 17.27, carbs: 2.78, fat: 8.72 },
  },
  edamame: {
    id: '11212', fdcId: 168411, group: '豆类与乳品', name: '熟毛豆仁',
    kcalPer100g: 121, nutrientsPer100g: { protein: 11.91, carbs: 8.91, fat: 5.2 },
  },
  chickpeas: {
    id: '16057', fdcId: 173757, group: '豆类与乳品', name: '鹰嘴豆（水煮沥干）',
    kcalPer100g: 164, nutrientsPer100g: { protein: 8.86, carbs: 27.42, fat: 2.59 },
  },
  lentils: {
    id: '16070', fdcId: 172421, group: '豆类与乳品', name: '小扁豆（水煮沥干）',
    kcalPer100g: 116, nutrientsPer100g: { protein: 9.02, carbs: 20.13, fat: 0.38 },
  },
  yogurt: {
    id: '01256', fdcId: 170894, group: '豆类与乳品', name: '希腊酸奶（原味脱脂）',
    kcalPer100g: 59, nutrientsPer100g: { protein: 10.19, carbs: 3.6, fat: 0.39 },
  },
  milk: {
    id: '01082', fdcId: 170872, group: '豆类与乳品', name: '低脂牛奶（1%乳脂）',
    kcalPer100g: 42, nutrientsPer100g: { protein: 3.37, carbs: 4.99, fat: 0.97 },
  },
  broccoli: {
    id: '11091', fdcId: 169967, group: '蔬菜与水果', name: '西兰花（水煮沥干）',
    kcalPer100g: 35, nutrientsPer100g: { protein: 2.38, carbs: 7.18, fat: 0.41 },
  },
  lettuce: {
    id: '11251', fdcId: 169247, group: '蔬菜与水果', name: '罗马生菜（生）',
    kcalPer100g: 17, nutrientsPer100g: { protein: 1.23, carbs: 3.29, fat: 0.3 },
  },
  tomato: {
    id: '11529', fdcId: 170457, group: '蔬菜与水果', name: '红番茄（生）',
    kcalPer100g: 18, nutrientsPer100g: { protein: 0.88, carbs: 3.89, fat: 0.2 },
  },
  cucumber: {
    id: '11205', fdcId: 168409, group: '蔬菜与水果', name: '黄瓜（带皮，生）',
    kcalPer100g: 15, nutrientsPer100g: { protein: 0.65, carbs: 3.63, fat: 0.11 },
  },
  carrot: {
    id: '11124', fdcId: 170393, group: '蔬菜与水果', name: '胡萝卜（生）',
    kcalPer100g: 41, nutrientsPer100g: { protein: 0.93, carbs: 9.58, fat: 0.24 },
  },
  apple: {
    id: '09003', fdcId: 171688, group: '蔬菜与水果', name: '带皮苹果（生）',
    kcalPer100g: 52, nutrientsPer100g: { protein: 0.26, carbs: 13.81, fat: 0.17 },
  },
  banana: {
    id: '09040', fdcId: 173944, group: '蔬菜与水果', name: '香蕉（去皮）',
    kcalPer100g: 89, nutrientsPer100g: { protein: 1.09, carbs: 22.84, fat: 0.33 },
  },
  avocado: {
    id: '09037', fdcId: 171705, group: '蔬菜与水果', name: '牛油果（果肉）',
    kcalPer100g: 160, nutrientsPer100g: { protein: 2, carbs: 8.53, fat: 14.66 },
  },
  blueberries: {
    id: '09050', fdcId: 171711, group: '蔬菜与水果', name: '蓝莓（生）',
    kcalPer100g: 57, nutrientsPer100g: { protein: 0.74, carbs: 14.49, fat: 0.33 },
  },
  strawberries: {
    id: '09316', fdcId: 167762, group: '蔬菜与水果', name: '草莓（生）',
    kcalPer100g: 32, nutrientsPer100g: { protein: 0.67, carbs: 7.68, fat: 0.3 },
  },
  almond: {
    id: '12061', fdcId: 170567, group: '坚果、种子与调味', name: '杏仁（原味）',
    kcalPer100g: 579, nutrientsPer100g: { protein: 21.15, carbs: 21.55, fat: 49.93 },
  },
  chia: {
    id: '12006', fdcId: 170554, group: '坚果、种子与调味', name: '奇亚籽（干）',
    kcalPer100g: 486, nutrientsPer100g: { protein: 16.54, carbs: 42.12, fat: 30.74 },
  },
  oil: {
    id: '04053', fdcId: 171413, group: '坚果、种子与调味', name: '橄榄油',
    kcalPer100g: 884, nutrientsPer100g: { protein: 0, carbs: 0, fat: 100 },
  },
  lemon: {
    id: '09152', fdcId: 167747, group: '坚果、种子与调味', name: '柠檬汁（鲜榨）',
    kcalPer100g: 22, nutrientsPer100g: { protein: 0.35, carbs: 6.9, fat: 0.24 },
  },
  soy: {
    id: '16123', fdcId: 174277, group: '坚果、种子与调味', name: '酱油（酿造）',
    kcalPer100g: 53, nutrientsPer100g: { protein: 8.14, carbs: 4.93, fat: 0.57 },
  },
}
