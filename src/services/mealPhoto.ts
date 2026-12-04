export const maxPhotoMiB = 12
const maxPixels = 50_000_000
const longestSide = 960

export class PhotoError extends Error {}

// 有些手机提供的文件类型为空，读取文件头也能判断常见相机格式。
async function photoFormat(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 32).arrayBuffer())
  const header = String.fromCharCode(...bytes)
  if (header.startsWith('\xff\xd8\xff')) return 'jpeg'
  if (header.startsWith('\x89PNG\r\n\x1a\n')) return 'png'
  if (header.startsWith('RIFF') && header.slice(8, 12) === 'WEBP') return 'webp'
  if (header.slice(4, 8) === 'ftyp' && /heic|heix|hevc|hevx|mif1|msf1/.test(header.slice(8))) {
    return 'heif'
  }
  throw new PhotoError('请选择 JPEG、PNG、WebP 或 HEIC/HEIF 照片。')
}

export async function preparePhoto(file: File): Promise<Blob> {
  if (file.size > maxPhotoMiB * 1024 * 1024) {
    throw new PhotoError(`照片超过 ${maxPhotoMiB} MB，请选较小的图片。`)
  }
  const format = await photoFormat(file)
  const url = URL.createObjectURL(file)
  const image = new Image()
  const canvas = document.createElement('canvas')
  try {
    image.src = url
    await image.decode()
    const width = image.naturalWidth
    const height = image.naturalHeight
    if (!width || !height || width * height > maxPixels) {
      throw new PhotoError('图片尺寸过大或无法读取，请选较小的照片。')
    }
    const scale = Math.min(1, longestSide / Math.max(width, height))
    canvas.width = Math.max(1, Math.round(width * scale))
    canvas.height = Math.max(1, Math.round(height * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new PhotoError('无法处理照片，请换一张或继续只记食物。')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    // 浏览器解码时已应用拍摄方向；绘制后用正确方向重新编码。
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(blob => {
        if (blob && blob.size <= 512 * 1024) resolve(blob)
        else reject(new PhotoError('照片压缩失败，请换一张较小的照片。'))
      }, 'image/jpeg', 0.75)
    })
  } catch (error) {
    if (error instanceof PhotoError) throw error
    if (format === 'heif') throw new PhotoError('此浏览器无法读取这张 HEIC/HEIF 照片，请换成 JPEG 或 PNG。')
    throw new PhotoError('照片无法读取，请换一张 JPEG 或 PNG 图片。')
  } finally {
    URL.revokeObjectURL(url)
    canvas.width = canvas.height = 0
  }
}
