<script setup>
defineProps({
  imageUrl: { type: String, required: true },
})

const emit = defineEmits(['close'])
</script>

<template>
  <div class="poster-modal" @click.self="emit('close')">
    <div class="poster-modal-content">
      <p class="modal-title">长按图片保存到相册</p>
      <img class="modal-image" :src="imageUrl" alt="球迷DNA海报" />
      <p class="modal-hint">保存后发朋友圈，邀请好友一起测</p>
      <button class="modal-close" @click="emit('close')">关闭</button>
    </div>
  </div>
</template>

<style scoped>
.poster-modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(4px);
}

.poster-modal-content {
  max-width: 340px;
  width: 100%;
  text-align: center;
}

.modal-title {
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
}

.modal-image {
  width: 100%;
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
}

.modal-hint {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 14px 0;
}

.modal-close {
  padding: 10px 32px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  background: transparent;
  color: #fff;
  font-size: 0.9rem;
  cursor: pointer;
}
</style>
