# 你的球迷DNA是哪支球队？

2026 足球盛典人格测试 H5 小工具，用于引流分享。

## 功能

- 7 道趣味题目，匹配 10 种球迷人格
- AI 人物插画 + 高级质感分享海报
- 微信内长按保存海报、复制分享文案
- 公众号二维码引流位
- 访问统计（51.la / 百度统计 / Clarity）
- 微信链接分享卡片预览

## 快速开始

```bash
npm install
npm run dev
```

## 部署

```bash
npm run build
```

## 配置（一个文件搞定）

编辑 **`src/config/site.js`**：

### 1. 公众号引流

```js
promo: {
  accountName: '你的公众号名称',
  title: '扫码关注 · 获取每日赛程',
  qrcode: `${base}qrcode.png`,  // 替换 public/qrcode.png
  showQrcode: true,
  showOnWelcome: true,   // 欢迎页显示
  showOnPoster: true,    // 海报内显示
}
```

将你的公众号二维码保存为 `public/qrcode.png`（建议 200×200 以上）。

### 2. 访问统计

```js
analytics: {
  provider: '51la',  // 'none' | '51la' | 'baidu' | 'clarity'
  la51: { id: '你的ID', ck: '你的CK' },
}
```

| 平台 | 申请地址 | 说明 |
|------|----------|------|
| 51.la | https://www.51.la/ | 国内常用，免费 |
| 百度统计 | https://tongji.baidu.com/ | 国内常用 |
| Clarity | https://clarity.microsoft.com/ | 微软，免费热力图 |

### 3. 微信分享卡片

```js
share: {
  title: '你的球迷DNA是哪支球队？',
  description: '7道题测出你的足球人格...',
  image: `${base}share-cover.webp`,  // 替换 public/share-cover.webp
}
```

分享图建议尺寸 **1200×630**，替换 `public/share-cover.webp`。

## 微信内体验优化

- 顶部提示条：引导分享和保存海报
- 海报保存：微信内弹窗展示图片，**长按保存到相册**
- 分享文案：一键复制带链接的完整文案
- 链接预览：通过 og / weixin meta 标签配置

> 自定义「分享给朋友」标题需微信 JS-SDK + 后端签名，静态站点用链接预览 meta 即可。

## 统计事件

| 事件 | 触发时机 |
|------|----------|
| page_view | 切换欢迎/答题/结果页 |
| quiz_start | 点击开始测试 |
| quiz_complete | 完成测试 |
| poster_save | 保存海报 |
| share_click | 复制分享文案 |

## 图片优化

```bash
npm run optimize:characters  # 压缩人物插画
```
