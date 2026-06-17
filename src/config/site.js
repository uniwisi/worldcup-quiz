/**
 * 站点配置 — 修改此文件即可完成统计、引流、分享设置
 */
const base = import.meta.env.BASE_URL

export const siteConfig = {
  // 公众号 / 品牌引流
  promo: {
    accountName: '世界杯观赛助手',
    title: '扫码关注 · 获取每日赛程',
    subtitle: '世界杯观赛助手',
    qrcode: `${base}qrcode.png`,
    showQrcode: true,
    // 欢迎页底部是否显示引流
    showOnWelcome: true,
    // 结果页海报内是否显示二维码
    showOnPoster: true,
  },

  // 微信 / 朋友圈分享卡片（链接预览）
  share: {
    title: '你的球迷DNA是哪支球队？',
    description: '7道题测出你的足球人格，生成专属球迷海报，快来PK！',
    image: `${base}share-cover.webp`,
  },

  /**
   * 访问统计
   * provider: 'none' | '51la' | 'baidu' | 'clarity'
   * 申请地址：
   *   51.la   → https://www.51.la/
   *   百度统计 → https://tongji.baidu.com/
   *   Clarity → https://clarity.microsoft.com/
   */
  analytics: {
    provider: 'none',
    // 51.la：填 id 和 ck（控制台获取）
    la51: { id: '', ck: '' },
    // 百度统计：填 hm.js 后面的 ID
    baidu: { id: '' },
    // Microsoft Clarity：填 project id
    clarity: { id: '' },
  },
}
