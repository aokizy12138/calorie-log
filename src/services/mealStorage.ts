import type { FoodEntry } from '../domain/energy'

export const mealNames = ['早餐', '午餐', '晚餐'] as const
export type MealName = (typeof mealNames)[number]

export interface MealEntry extends FoodEntry {
  day: string
  meal: MealName
  photo?: Blob
}

export function localDay(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [date.getFullYear(), month, day].join('-')
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('calorie-log', 1)
    request.onupgradeneeded = () => {
      const entries = request.result.createObjectStore('entries', { autoIncrement: true })
      entries.createIndex('day', 'day')
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function saveEntry(entry: MealEntry): Promise<void> {
  const db = await openDatabase()
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction('entries', 'readwrite')
      transaction.oncomplete = () => resolve()
      transaction.onabort = () => reject(transaction.error)
      transaction.objectStore('entries').add(entry)
    })
  } finally {
    db.close()
  }
}

export async function readEntries(day?: string): Promise<MealEntry[]> {
  const db = await openDatabase()
  try {
    return await new Promise<MealEntry[]>((resolve, reject) => {
      const store = db.transaction('entries').objectStore('entries')
      const request = store.index('day').getAll(day)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } finally {
    db.close()
  }
}
