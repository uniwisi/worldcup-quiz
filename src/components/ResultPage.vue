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
    await document.fonts.ready
    const accent = props.result.color
    const canvas = await html2canvas(posterRef.value, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#141b2d',
      logging: false,
      onclone: (_doc, element) => {
        // 避免 Google Fonts 跨域污染 canvas
        element.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif'
        element.querySelectorAll('*').forEach((el) => {
          el.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif'
        })
        element.querySelectorAll('.trait-tag').forEach((el) => {
          el.style.border = `1px solid ${accent}55`
          el.style.color = accent
        })
      },
    })
    const link = document.createElement('a')
    link.download = `球迷DNA-${props.result.name}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  } catch (e) {
    console.error('poster save failed:', e)
    alert('海报生成失败，请右键海报区域截图保存')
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
        <h2 class="poster-name" :style="{ color: result.color }">{{ result.name }}</h2>
        <p class="poster-tagline">{{ result.tagline }}</p>
        <div class="poster-traits">
          <span
            v-for="trait in result.traits"
            :key="trait"
            class="trait-tag"
            :style="{ color: result.color, borderColor: result.color + '55' }"
          >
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

    <p class="result-hint">点击「保存海报」下载图片 · 也可右键截图分享</p>
  </div>
</template>
