import { siteConfig } from '../config/site.js'

export function isWeChat() {
  return /MicroMessenger/i.test(navigator.userAgent)
}

export function isMobile() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
}

export function getAbsoluteUrl(path) {
  if (path.startsWith('http')) return path
  return new URL(path, window.location.origin + import.meta.env.BASE_URL).href
}

/** 设置微信分享链接预览（朋友圈/聊天卡片） */
export function setupShareMeta(overrides = {}) {
  const { title, description, image } = siteConfig.share
  const shareTitle = overrides.title || title
  const shareDesc = overrides.description || description
  const shareImage = getAbsoluteUrl(overrides.image || image)
  const shareUrl = overrides.url || window.location.href.split('#')[0]

  setMeta('og:title', shareTitle)
  setMeta('og:description', shareDesc)
  setMeta('og:image', shareImage)
  setMeta('og:url', shareUrl)
  setMeta('og:type', 'website')

  // 微信专用
  setMeta('weixin:title', shareTitle, 'name')
  setMeta('weixin:description', shareDesc, 'name')
  setMeta('weixin:image', shareImage, 'name')

  document.title = shareTitle
}

function setMeta(key, content, attr = 'property') {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}
