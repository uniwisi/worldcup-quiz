<script setup>
import { siteConfig } from '../config/site.js'

defineProps({
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <div class="promo-block" :class="{ compact }">
    <div class="promo-info">
      <p class="promo-title">{{ siteConfig.promo.title }}</p>
      <p class="promo-name">{{ siteConfig.promo.accountName }}</p>
      <p v-if="!compact" class="promo-sub">{{ siteConfig.promo.subtitle }}</p>
    </div>
    <div v-if="siteConfig.promo.showQrcode" class="promo-qr-wrap">
      <img
        class="promo-qr"
        :src="siteConfig.promo.qrcode"
        alt="公众号二维码"
      />
      <span class="promo-qr-tip">长按识别</span>
    </div>
  </div>
</template>

<style scoped>
.promo-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 18px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.promo-block.compact {
  padding: 12px 14px;
}

.promo-title {
  font-size: 0.8rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.promo-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--accent-green);
  margin-top: 4px;
}

.promo-sub {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 4px;
}

.promo-qr-wrap {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.promo-qr {
  width: 72px;
  height: 72px;
  border-radius: 8px;
  background: #fff;
  padding: 4px;
  object-fit: contain;
}

.promo-block.compact .promo-qr {
  width: 60px;
  height: 60px;
}

.promo-qr-tip {
  font-size: 0.6rem;
  color: rgba(255, 255, 255, 0.4);
}
</style>
