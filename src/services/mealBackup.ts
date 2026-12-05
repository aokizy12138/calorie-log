import { readEntries } from './mealStorage'
import { readGoal } from './dailyGoal'
import { withKnownNutrients } from '../domain/energy'

function photoData(photo: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(photo)
  })
}

export async function createBackup(): Promise<Blob> {
  const entries = await readEntries()
  const goal = readGoal()
  const parts: BlobPart[] = [
    '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'">',
    '<title>卡路里记录备份</title><style>body{font:1rem/1.6 system-ui;max-width:46rem;margin:auto;padding:1rem;color:#283e33;overflow-wrap:anywhere}img{max-width:100%;max-height:18rem}article{border-top:1px solid #ccc}</style>',
    '<h1>卡路里记录备份</h1>',
    `<p>共 ${entries.length} 项 · 导出时的每日目标：${goal === null ? '未设置' : goal + ' kcal'}</p>`,
    '<p>估算值，仅供参考，不构成医疗或营养建议。</p>',
  ]
  let day = ''
  for (const entry of entries) {
    if (day !== entry.day) {
      day = entry.day
      const heading = document.createElement('h2')
      heading.textContent = day
      parts.push(heading.outerHTML)
    }
    const article = document.createElement('article')
    const title = document.createElement('h3')
    title.textContent = entry.meal + ' · ' + entry.name
    const info = document.createElement('p')
    const details = [entry.kcal === null ? '热量未填' : entry.kcal + ' kcal']
    if (entry.grams !== undefined) details.push(entry.grams + ' 克')
    const nutrients = withKnownNutrients(entry).nutrients
    if (nutrients) {
      details.push(`蛋白质 ${nutrients.protein.toFixed(1)} 克 · 碳水化合物 ${nutrients.carbs.toFixed(1)} 克 · 脂肪 ${nutrients.fat.toFixed(1)} 克`)
    } else {
      details.push('主要营养未知')
    }
    info.textContent = details.join(' · ')
    article.append(title, info)
    if (entry.photo) {
      const image = document.createElement('img')
      image.alt = entry.name + '的留档照片'
      image.src = await photoData(entry.photo)
      article.append(image)
    }
    parts.push(article.outerHTML)
  }
  parts.push('</html>')
  return new Blob(parts, { type: 'text/html;charset=utf-8' })
}
