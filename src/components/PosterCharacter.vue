<script setup>
defineProps({
  id: { type: String, required: true },
  color: { type: String, required: true },
  colorLight: { type: String, default: '#ffffff' },
})
</script>

<template>
  <svg
    class="poster-character"
    viewBox="0 0 200 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- 背景光晕 -->
    <ellipse cx="100" cy="118" rx="78" ry="72" :fill="color" opacity="0.18" />
    <ellipse cx="100" cy="122" rx="52" ry="48" :fill="colorLight" opacity="0.12" />

    <!-- samba: 舞动艺术家 -->
    <g v-if="id === 'samba'">
      <circle cx="100" cy="52" r="22" :fill="colorLight" />
      <path d="M78 78 Q100 68 122 78 L118 130 Q100 120 82 130 Z" :fill="color" />
      <path d="M72 90 Q55 70 48 95" stroke="colorLight" stroke-width="8" stroke-linecap="round" />
      <path d="M128 88 Q148 65 155 88" stroke="colorLight" stroke-width="8" stroke-linecap="round" />
      <path d="M88 130 L78 175 M112 130 L122 168" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <circle cx="93" cy="48" r="3" fill="#1a1a2e" /><circle cx="107" cy="48" r="3" fill="#1a1a2e" />
      <path d="M92 58 Q100 64 108 58" stroke="#1a1a2e" stroke-width="2" fill="none" />
    </g>

    <!-- tank: 纪律战士 -->
    <g v-else-if="id === 'tank'">
      <circle cx="100" cy="50" r="22" :fill="colorLight" />
      <rect x="78" y="74" width="44" height="58" rx="8" :fill="color" />
      <path d="M72 88 L62 108 M128 88 L138 108" :stroke="colorLight" stroke-width="9" stroke-linecap="round" />
      <path d="M86 132 L86 172 M114 132 L114 172" :stroke="color" stroke-width="11" stroke-linecap="round" />
      <circle cx="93" cy="46" r="3" fill="#1a1a2e" /><circle cx="107" cy="46" r="3" fill="#1a1a2e" />
      <rect x="90" y="54" width="20" height="3" rx="1.5" fill="#1a1a2e" />
    </g>

    <!-- swordsman: 剑客 -->
    <g v-else-if="id === 'swordsman'">
      <circle cx="100" cy="52" r="22" :fill="colorLight" />
      <path d="M82 76 L118 76 L112 128 L88 128 Z" :fill="color" />
      <path d="M120 70 L165 35" :stroke="colorLight" stroke-width="5" stroke-linecap="round" />
      <path d="M88 128 L82 170 M112 128 L118 168" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <circle cx="93" cy="48" r="3" fill="#1a1a2e" /><circle cx="107" cy="48" r="3" fill="#1a1a2e" />
      <path d="M94 58 Q100 52 106 58" stroke="#1a1a2e" stroke-width="2" fill="none" />
    </g>

    <!-- matador: 斗牛士 -->
    <g v-else-if="id === 'matador'">
      <circle cx="100" cy="50" r="22" :fill="colorLight" />
      <path d="M80 74 Q100 68 120 74 L115 126 Q100 118 85 126 Z" :fill="color" />
      <path d="M68 82 Q45 95 55 120 Q75 100 80 90" :fill="colorLight" opacity="0.85" />
      <path d="M88 126 L84 168 M112 126 L116 166" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <circle cx="93" cy="46" r="3" fill="#1a1a2e" /><circle cx="107" cy="46" r="3" fill="#1a1a2e" />
    </g>

    <!-- rooster: 明星 -->
    <g v-else-if="id === 'rooster'">
      <circle cx="100" cy="48" r="23" :fill="colorLight" />
      <path d="M78 72 Q100 66 122 72 L118 124 Q100 116 82 124 Z" :fill="color" />
      <path d="M70 78 L58 68 M130 78 L142 68" :stroke="colorLight" stroke-width="8" stroke-linecap="round" />
      <path d="M86 124 L82 168 M114 124 L118 166" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <path d="M88 40 L100 28 L112 40" :fill="colorLight" opacity="0.9" />
      <circle cx="93" cy="46" r="3" fill="#1a1a2e" /><circle cx="107" cy="46" r="3" fill="#1a1a2e" />
    </g>

    <!-- samurai: 武士 -->
    <g v-else-if="id === 'samurai'">
      <circle cx="100" cy="50" r="22" :fill="colorLight" />
      <path d="M84 74 L116 74 L112 126 L88 126 Z" :fill="color" />
      <path d="M100 30 L100 48" :stroke="colorLight" stroke-width="4" />
      <ellipse cx="100" cy="28" rx="18" ry="5" :fill="colorLight" opacity="0.8" />
      <path d="M88 126 L92 172 M112 126 L108 170" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <circle cx="93" cy="46" r="3" fill="#1a1a2e" /><circle cx="107" cy="46" r="3" fill="#1a1a2e" />
    </g>

    <!-- lion: 三狮 -->
    <g v-else-if="id === 'lion'">
      <circle cx="100" cy="52" r="22" :fill="colorLight" />
      <path d="M82 76 L118 76 L114 128 L86 128 Z" :fill="color" />
      <path d="M100 76 L100 62" :stroke="colorLight" stroke-width="6" stroke-linecap="round" />
      <circle cx="100" cy="56" r="8" :fill="colorLight" opacity="0.6" />
      <path d="M86 128 L84 170 M114 128 L116 168" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <circle cx="93" cy="48" r="3" fill="#1a1a2e" /><circle cx="107" cy="48" r="3" fill="#1a1a2e" />
      <path d="M94 58 Q100 62 106 58" stroke="#1a1a2e" stroke-width="2" fill="none" />
    </g>

    <!-- african: 雄狮 -->
    <g v-else-if="id === 'african'">
      <circle cx="100" cy="50" r="23" :fill="colorLight" />
      <path d="M80 74 Q100 68 120 74 L116 124 Q100 116 84 124 Z" :fill="color" />
      <path d="M75 90 L55 105 M125 88 L148 100" :stroke="colorLight" stroke-width="9" stroke-linecap="round" />
      <path d="M82 124 L72 168 M118 124 L132 162" :stroke="color" stroke-width="11" stroke-linecap="round" />
      <path d="M82 38 Q100 28 118 38" :stroke="colorLight" stroke-width="4" fill="none" />
      <circle cx="93" cy="46" r="3" fill="#1a1a2e" /><circle cx="107" cy="46" r="3" fill="#1a1a2e" />
    </g>

    <!-- latin: 派对 -->
    <g v-else-if="id === 'latin'">
      <circle cx="100" cy="48" r="23" :fill="colorLight" />
      <path d="M80 72 Q100 66 120 72 L116 122 Q100 114 84 122 Z" :fill="color" />
      <path d="M68 80 Q50 60 42 85" :stroke="colorLight" stroke-width="8" stroke-linecap="round" />
      <path d="M132 80 Q152 58 158 82" :stroke="colorLight" stroke-width="8" stroke-linecap="round" />
      <circle cx="42" cy="85" r="8" :fill="colorLight" opacity="0.7" />
      <circle cx="158" cy="82" r="8" :fill="colorLight" opacity="0.7" />
      <path d="M86 122 L80 166 M114 122 L120 164" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <circle cx="93" cy="44" r="3" fill="#1a1a2e" /><circle cx="107" cy="44" r="3" fill="#1a1a2e" />
      <path d="M90 54 Q100 62 110 54" stroke="#1a1a2e" stroke-width="2" fill="none" />
    </g>

    <!-- nordic: 冷静观察者 -->
    <g v-else-if="id === 'nordic'">
      <circle cx="100" cy="50" r="22" :fill="colorLight" />
      <path d="M84 74 L116 74 L112 126 L88 126 Z" :fill="color" />
      <rect x="118" y="88" width="28" height="36" rx="4" :fill="colorLight" opacity="0.75" />
      <path d="M88 126 L90 170 M112 126 L110 168" :stroke="color" stroke-width="10" stroke-linecap="round" />
      <circle cx="93" cy="46" r="3" fill="#1a1a2e" /><circle cx="107" cy="46" r="3" fill="#1a1a2e" />
      <rect x="90" y="54" width="20" height="2" rx="1" fill="#1a1a2e" />
    </g>

    <!-- 地面 -->
    <ellipse cx="100" cy="188" rx="56" ry="8" :fill="color" opacity="0.25" />
  </svg>
</template>

<style scoped>
.poster-character {
  width: 160px;
  height: 176px;
  display: block;
  margin: 0 auto;
}
</style>
