<script setup>
import { ref } from 'vue'
import html2canvas from 'html2canvas'

const props = defineProps({
  result: { type: Object, required: true },
})

defineEmits(['restart'])

const posterRef = ref(null)
const saving = ref(false)
const copied = ref(false)

// 引流配置 — 替换为你的公众号名称 / 二维码图片
const promo = {
  title: '扫码关注 · 获取更多赛程',
  subtitle: '世界杯观赛助手',
  // 将二维码图片放到 public/qrcode.png 即可显示
  qrcode: './qrcode.png',
  showQrcode: false,
}

async function savePoster() {
  if (!posterRef.value || saving.value) return
  saving.value = true
  try {
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    })
    const link = document.createElement('a')
    link.download = `球迷DNA-${props.result.name}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  } catch (e) {
    alert('海报生成失败，请长按截图保存')
  } finally {
    saving.value = false
  }
}

async function copyLink() {
  const url = window.location.href
  try {
    await navigator.clipboard.writeText(`${props.result.shareText}\n${url}`)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    const input = document.createElement('input')
    input.value = url
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  }
}

function shareNative() {
  if (navigator.share) {
    navigator.share({
      title: '你的球迷DNA是哪支球队？',
      text: props.result.shareText,
      url: window.location.href,
    })
  } else {
    copyLink()
  }
}
</script>

<template>
  <div class="page result-page">
    <div class="result-header">
      <p class="result-label">测试完成！你的球迷DNA是</p>
    </div>

    <!-- 可截图分享的海报区域 -->
    <div ref="posterRef" class="poster" :style="{ '--accent': result.color }">
      <div class="poster-bg" :style="{ background: result.gradient }"></div>
      <div class="poster-content">
        <div class="poster-top">
          <span class="poster-badge">2026 足球盛典</span>
          <span class="poster-emoji">{{ result.emoji }}</span>
        </div>
        <h2 class="poster-name">{{ result.name }}</h2>
        <p class="poster-tagline">{{ result.tagline }}</p>
        <div class="poster-traits">
          <span v-for="trait in result.traits" :key="trait" class="trait-tag">
            {{ trait }}
          </span>
        </div>
        <p class="poster-desc">{{ result.description }}</p>
        <div class="poster-match">
          <span class="match-label">灵魂主队</span>
          <span class="match-teams">{{ result.matchTeams.join(' · ') }}</span>
        </div>
        <div class="poster-footer">
          <div class="poster-promo">
            <p class="promo-title">{{ promo.title }}</p>
            <p class="promo-sub">{{ promo.subtitle }}</p>
          </div>
          <div v-if="promo.showQrcode" class="poster-qr">
            <img :src="promo.qrcode" alt="二维码" />
          </div>
        </div>
      </div>
    </div>

    <div class="result-actions">
      <button class="btn-primary" :disabled="saving" @click="savePoster">
        {{ saving ? '生成中...' : '📸 保存海报' }}
      </button>
      <button class="btn-secondary" @click="shareNative">
        {{ copied ? '✓ 已复制' : '🔗 分享好友' }}
      </button>
      <button class="btn-ghost" @click="$emit('restart')">重新测试</button>
    </div>

    <p class="result-hint">长按海报可截图保存 · 分享给好友一起测</p>
  </div>
</template>
