// 构建完成后收集 Vite 的真实文件名，生成与这一版网页配套的离线清单。
import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'

const output = new URL('../dist/', import.meta.url)
async function collect(folder, prefix = '') {
  const files = []
  for (const item of await readdir(folder, { withFileTypes: true })) {
    const path = prefix + item.name
    if (item.isDirectory()) files.push(...await collect(new URL(item.name + '/', folder), path + '/'))
    else if (path !== 'sw.js') files.push(path)
  }
  return files.sort()
}

const files = await collect(output)
const worker = await readFile(new URL('./offline-worker.js', import.meta.url), 'utf8')
const hash = createHash('sha256').update(worker)
for (const file of files) hash.update(file).update(await readFile(new URL(file, output)))
const version = hash.digest('hex').slice(0, 16)
const settings = `const version = ${JSON.stringify(version)}\nconst files = ${JSON.stringify(files)}\n`
await writeFile(new URL('sw.js', output), settings + worker)
