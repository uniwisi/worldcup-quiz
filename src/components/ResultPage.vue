<script setup>
import { ref, computed } from 'vue'
import html2canvas from 'html2canvas'
import PosterCharacter from './PosterCharacter.vue'
import PromoBlock from './PromoBlock.vue'
import PosterPreviewModal from './PosterPreviewModal.vue'
import { siteConfig } from '../config/site.js'
import { isWeChat } from '../utils/wechat.js'
import { copyShareText, getShareHint } from '../utils/share.js'
import { trackEvent } from '../utils/analytics.js'
import { setupShareMeta } from '../utils/wechat.js'

const props = defineProps({
  result: { type: Object, required: true },
})

defineEmits(['restart'])

const posterRef = ref(null)
const saving = ref(false)
const copied = ref(false)
const shareHint = ref('')
const previewUrl = ref('')
const showPreview = ref(false)
const inWechat = isWeChat()

const promo = computed(() => siteConfig.promo)

async function renderPosterCanvas() {
  await document.fonts.ready
  const accent = props.result.color
  return html2canvas(posterRef.value, {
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
}

async function savePoster() {
  if (!posterRef.value || saving.value) return
  saving.value = true
  try {
    const canvas = await renderPosterCanvas()
    const dataUrl = canvas.toDataURL('image/png')
    trackEvent('poster_save', { result: props.result.id, wechat: inWechat })

    if (inWechat) {
      previewUrl.value = dataUrl
      showPreview.value = true
      return
    }

    const link = document.createElement('a')
    link.download = `球迷DNA-${props.result.name}.png`
    link.href = dataUrl
    link.click()
  } catch (e) {
    console.error('poster save failed:', e)
    alert(inWechat ? '海报生成失败，请截屏保存' : '海报生成失败，请右键海报区域截图保存')
  } finally {
    saving.value = false
  }
}

async function shareToFriend() {
  const ok = await copyShareText(props.result)
  copied.value = ok
  shareHint.value = ok ? getShareHint() : '复制失败，请手动复制链接'
  trackEvent('share_click', { result: props.result.id, wechat: inWechat })
  setTimeout(() => {
    copied.value = false
    shareHint.value = ''
  }, 4000)
}

setupShareMeta({
  title: `我是「${props.result.name}」· 你的球迷DNA是哪支球队？`,
  description: props.result.shareText,
})
</script>

<template>
  <div class="page result-page">
    <div class="result-header">
      <p class="result-label">测试完成 · 你的球迷 DNA</p>
    </div>

    <div
      ref="posterRef"
      class="poster-card"
      :style="{ '--c': result.color, '--cl': result.colorLight || '#ffffff' }"
    >
      <div class="poster-hero" :style="{ background: result.gradient }"></div>
      <div class="poster-noise"></div>

      <div class="poster-avatar-wrap">
        <PosterCharacter :id="result.id" />
      </div>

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
          <span v-for="trait in result.traits" :key="trait" class="poster-trait">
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
            <p class="brand-sub">{{ promo.accountName }}</p>
          </div>
          <div v-if="promo.showQrcode && promo.showOnPoster" class="poster-qr">
            <img :src="promo.qrcode" alt="公众号二维码" crossorigin="anonymous" />
            <span class="poster-qr-label">扫码关注</span>
          </div>
        </div>
      </div>
    </div>

    <div class="result-actions">
      <button class="btn-primary" :disabled="saving" @click="savePoster">
        {{ saving ? '生成中...' : inWechat ? '📸 生成海报（长按保存）' : '📸 保存海报' }}
      </button>
      <button class="btn-secondary" @click="shareToFriend">
        {{ copied ? '✓ 文案已复制' : '🔗 复制分享文案' }}
      </button>
      <button class="btn-ghost" @click="$emit('restart')">重新测试</button>
    </div>

    <p v-if="shareHint" class="share-hint">{{ shareHint }}</p>
    <p v-else class="result-hint">
      {{ inWechat ? '微信内：点右上角 ··· 分享给好友' : '复制文案发给好友，一起测球迷DNA' }}
    </p>

    <PromoBlock />

    <PosterPreviewModal
      v-if="showPreview"
      :image-url="previewUrl"
      @close="showPreview = false"
    />
  </div>
</template>
