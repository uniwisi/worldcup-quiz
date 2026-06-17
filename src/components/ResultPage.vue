<script setup>
import { ref } from 'vue'
import html2canvas from 'html2canvas'
import PosterCharacter from './PosterCharacter.vue'

const props = defineProps({
  result: { type: Object, required: true },
})

defineEmits(['restart'])

const posterRef = ref(null)
const saving = ref(false)
const copied = ref(false)

const promo = {
  title: '扫码关注 · 获取更多赛程',
  subtitle: '世界杯观赛助手',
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
      backgroundColor: '#0c0f18',
      logging: false,
      onclone: (_doc, element) => {
        const font = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif'
        const light = props.result.colorLight || '#ffffff'
        element.style.fontFamily = font
        element.querySelectorAll('*').forEach((el) => {
          el.style.fontFamily = font
        })
        element.querySelectorAll('.poster-title').forEach((el) => {
          el.style.background = 'none'
          el.style.webkitTextFillColor = light
          el.style.color = light
        })
        element.querySelectorAll('.poster-trait').forEach((el) => {
          el.style.border = `1px solid ${accent}44`
          el.style.color = light
        })
        element.querySelectorAll('.teams-label').forEach((el) => {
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
      <p class="result-label">测试完成 · 你的球迷 DNA</p>
    </div>

    <div
      ref="posterRef"
      class="poster-card"
      :style="{
        '--c': result.color,
        '--cl': result.colorLight || '#ffffff',
      }"
    >
      <!-- 顶部渐变氛围 -->
      <div class="poster-hero" :style="{ background: result.gradient }"></div>
      <div class="poster-noise"></div>

      <!-- 人物区 -->
      <div class="poster-avatar-wrap">
        <PosterCharacter
          :id="result.id"
          :color="result.color"
          :color-light="result.colorLight || '#ffffff'"
        />
      </div>

      <!-- 信息区 -->
      <div class="poster-body">
        <div class="poster-meta">
          <span class="poster-event">2026 足球盛典</span>
          <span class="poster-mbti">{{ result.mbti }}</span>
        </div>

        <div class="poster-title-row">
          <h2 class="poster-title">{{ result.name }}</h2>
          <span class="poster-flag">{{ result.emoji }}</span>
        </div>

        <p class="poster-tagline">「{{ result.tagline }}」</p>

        <div class="poster-traits">
          <span
            v-for="trait in result.traits"
            :key="trait"
            class="poster-trait"
          >
            {{ trait }}
          </span>
        </div>

        <div class="poster-quote">
          <p>{{ result.description }}</p>
        </div>

        <div class="poster-teams">
          <span class="teams-label">SOUL TEAMS</span>
          <span class="teams-value">{{ result.matchTeams.join('  ·  ') }}</span>
        </div>

        <div class="poster-bottom">
          <div class="poster-brand">
            <p class="brand-title">{{ promo.title }}</p>
            <p class="brand-sub">{{ promo.subtitle }}</p>
          </div>
          <div v-if="promo.showQrcode" class="poster-qr">
            <img :src="promo.qrcode" alt="二维码" />
          </div>
          <div v-else class="poster-watermark">FAN DNA TEST</div>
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

    <p class="result-hint">点击「保存海报」下载高清图 · 分享给好友一起测</p>
  </div>
</template>
