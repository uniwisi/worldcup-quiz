# 你的球迷DNA是哪支球队？

2026 足球盛典人格测试 H5 小工具，用于引流分享。

## 功能

- 7 道趣味题目，匹配 10 种球迷人格
- 生成精美结果海报，一键保存分享
- 分享链接带结果参数（`?r=samba`），好友打开直接看结果
- 海报底部预留公众号引流位

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:5173

## 部署

```bash
npm run build
```

将 `dist/` 目录部署到任意静态托管（Vercel、腾讯云 COS、GitHub Pages 等）。

## 引流配置

编辑 `src/components/ResultPage.vue` 中的 `promo` 对象：

```js
const promo = {
  title: '扫码关注 · 获取更多赛程',  // 改成你的文案
  subtitle: '世界杯观赛助手',         // 你的公众号/品牌名
  qrcode: './qrcode.png',            // 二维码图片路径
  showQrcode: true,                  // 改为 true 显示二维码
}
```

将公众号二维码图片放到 `public/qrcode.png`。

## 人格类型

| ID | 名称 | 灵魂主队 |
|----|------|----------|
| samba | 桑巴艺术家 | 巴西 |
| tank | 铁血战车 | 德国 |
| swordsman | 蓝白剑客 | 阿根廷 |
| matador | 斗牛士之魂 | 西班牙 |
| rooster | 高卢雄鸡 | 法国 |
| samurai | 东亚武士 | 日本 |
| lion | 三狮之心 | 英格兰 |
| african | 非洲雄狮 | 塞内加尔 |
| latin | 拉丁派对王 | 墨西哥 |
| nordic | 北欧冰人 | 丹麦 |

## 合规说明

- 未使用 FIFA 官方标识，仅作趣味人格测试
- 队旗 emoji 为通用展示，非官方授权
