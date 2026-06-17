import { siteConfig } from '../config/site.js'

export function initAnalytics() {
  const { provider, la51, baidu, clarity } = siteConfig.analytics
  if (provider === 'none' || !provider) return

  if (provider === '51la' && la51.id) {
    injectScript('//sdk.51.la/js-sdk-pro.min.js', { id: 'LA_COLLECT', charset: 'UTF-8' })
    const init = document.createElement('script')
    init.textContent = `LA.init({id:"${la51.id}",ck:"${la51.ck}"})`
    document.head.appendChild(init)
    return
  }

  if (provider === 'baidu' && baidu.id) {
    window._hmt = window._hmt || []
    injectScript(`https://hm.baidu.com/hm.js?${baidu.id}`)
    return
  }

  if (provider === 'clarity' && clarity.id) {
    const init = document.createElement('script')
    init.textContent = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarity.id}");`
    document.head.appendChild(init)
  }
}

export function trackEvent(name, params = {}) {
  const { provider } = siteConfig.analytics
  try {
    if (provider === '51la' && window.LA) {
      window.LA.track(name, params)
    }
    if (provider === 'baidu' && window._hmt) {
      window._hmt.push(['_trackEvent', name, JSON.stringify(params)])
    }
    if (provider === 'clarity' && window.clarity) {
      window.clarity('event', name)
    }
  } catch {
    // 统计失败不影响主流程
  }
  if (import.meta.env.DEV) {
    console.log('[analytics]', name, params)
  }
}

export function trackPageView(page, extra = {}) {
  trackEvent('page_view', { page, ...extra })
}

function injectScript(src, attrs = {}) {
  const s = document.createElement('script')
  s.src = src
  s.async = true
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v))
  document.head.appendChild(s)
}
