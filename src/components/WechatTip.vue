<script setup>
import { isWeChat } from '../utils/wechat.js'

defineProps({
  show: { type: Boolean, default: true },
})
</script>

<template>
  <div v-if="show && isWeChat()" class="wechat-tip">
    <span class="wechat-tip-icon">💡</span>
    <span>微信内打开：分享请点右上角 ··· · 保存海报请长按图片</span>
  </div>
</template>

<style scoped>
.wechat-tip {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  font-size: 0.75rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.85);
  background: rgba(0, 200, 83, 0.15);
  border-bottom: 1px solid rgba(0, 200, 83, 0.25);
  backdrop-filter: blur(8px);
}

.wechat-tip-icon {
  flex-shrink: 0;
}
</style>
