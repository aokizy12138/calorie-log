<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { createBackup } from '../services/mealBackup'
import { localDay } from '../services/mealStorage'

const preparing = ref(false)
const backupUrl = ref('')
const filename = ref('')
const error = ref('')
const offlineStatus = ref('离线功能可在构建预览或上线版本中使用。')

async function exportRecords() {
  if (preparing.value) return
  preparing.value = true
  error.value = ''
  URL.revokeObjectURL(backupUrl.value)
  backupUrl.value = ''
  try {
    const file = await createBackup()
    backupUrl.value = URL.createObjectURL(file)
    filename.value = '卡路里记录-' + localDay() + '.html'
  } catch {
    error.value = '生成备份失败，请检查浏览器存储权限或可用空间后重试。'
  } finally {
    preparing.value = false
  }
}

onUnmounted(() => URL.revokeObjectURL(backupUrl.value))
onMounted(async () => {
  if (!import.meta.env.PROD) return
  if (!window.isSecureContext || !('serviceWorker' in navigator)) {
    offlineStatus.value = '当前地址仅支持在线访问。离线使用需要支持此功能的浏览器和 HTTPS 或 localhost。'
    return
  }
  offlineStatus.value = '正在准备离线页面…'
  try {
    const registration = await navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js')
    const installing = registration.installing
    if (!registration.active && installing) {
      await new Promise<void>((resolve, reject) => {
        function check() {
          if (installing?.state === 'activated') resolve()
          else if (installing?.state === 'redundant') reject(new Error())
          else return
          installing.removeEventListener('statechange', check)
        }
        installing.addEventListener('statechange', check)
        check()
      })
    }
    await navigator.serviceWorker.ready
    offlineStatus.value = '离线已就绪，可断网后重新打开本页。'
  } catch {
    offlineStatus.value = '离线页面准备失败，请联网刷新后重试。'
  }
})
</script>

<template>
  <section class="journal-tools" aria-labelledby="tools-title">
    <h2 id="tools-title">备份与离线</h2>
    <p>导出全部日期的餐食、照片和当前目标，保存后可用浏览器离线查阅。</p>
    <button type="button" :disabled="preparing" @click="exportRecords">{{ preparing ? '正在生成…' : '生成备份' }}</button>
    <a v-if="backupUrl" class="download" :href="backupUrl" :download="filename">保存备份文件</a>
    <p v-if="error" role="alert">{{ error }}</p>
    <details>
      <summary>添加到主屏幕与离线使用</summary>
      <p role="status">{{ offlineStatus }}</p>
      <p>iPhone、iPad 在 Safari 的分享菜单选“添加到主屏幕”；Android Chrome 在菜单选“安装应用”或“添加到主屏幕”。首次从主屏幕打开时请联网。</p>
    </details>
  </section>
</template>
