import { siteConfig } from '../config/site.js'
import { isWeChat } from './wechat.js'

export function buildShareText(result) {
  const url = window.location.href.split('#')[0]
  const text = result?.shareText || siteConfig.share.description
  return `${text}\n\n👉 点击测试你的球迷DNA：\n${url}`
}

export async function copyShareText(result) {
  const text = buildShareText(result)
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const input = document.createElement('textarea')
    input.value = text
    input.style.cssText = 'position:fixed;left:-9999px'
    document.body.appendChild(input)
    input.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(input)
    return ok
  }
}

export function getShareHint() {
  if (isWeChat()) {
    return '点击右上角 ··· 分享给好友或朋友圈'
  }
  return '链接已复制，粘贴发给好友即可'
}
