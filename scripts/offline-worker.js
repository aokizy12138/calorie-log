// version 和 files 由构建脚本提供。缓存只放随应用发布的文件。
const scope = self.registration.scope
const prefix = 'calorie-log:' + scope + ':'
const cacheName = prefix + version
const urls = new Set(files.map(file => new URL(file, scope).href))
const home = new URL('index.html', scope).href

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll([...urls].map(url => new Request(url, { cache: 'reload' })))
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const isHome = request.mode === 'navigate' &&
    (url.origin + url.pathname === scope || url.origin + url.pathname === home)
  if (!isHome && !urls.has(request.url)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    return await cache.match(isHome ? home : request.url) || fetch(request)
  })())
})
