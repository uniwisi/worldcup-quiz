<script setup>
import PromoBlock from './PromoBlock.vue'
import { siteConfig } from '../config/site.js'

defineEmits(['start'])
</script>

<template>
  <div class="page welcome-page">
    <div class="welcome-hero">
      <div class="trophy">⚽</div>
      <h1 class="title">你的球迷DNA</h1>
      <h2 class="subtitle">是哪支球队？</h2>
      <p class="desc">
        7道灵魂拷问，测出你的足球人格<br />
        生成专属球迷身份证，分享给好友PK
      </p>
    </div>

    <div class="welcome-features">
      <div class="feature">
        <span class="feature-icon">🎯</span>
        <span>7道趣味题目</span>
      </div>
      <div class="feature">
        <span class="feature-icon">🏆</span>
        <span>10种球迷人格</span>
      </div>
      <div class="feature">
        <span class="feature-icon">📸</span>
        <span>生成分享海报</span>
      </div>
    </div>

    <button class="btn-primary btn-start" @click="$emit('start')">
      开始测试
    </button>

    <PromoBlock v-if="siteConfig.promo.showOnWelcome" compact class="welcome-promo" />

    <p class="footer-note">2026 足球盛典 · 趣味测试</p>
  </div>
</template>
