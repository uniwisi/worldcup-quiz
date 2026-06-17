<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
})

const src = computed(() => `${import.meta.env.BASE_URL}characters/${props.id}.webp`)
</script>

<template>
  <img
    class="poster-character"
    :src="src"
    :alt="`${id} 球迷人格形象`"
    draggable="false"
    loading="lazy"
    decoding="async"
  />
</template>

<style scoped>
.poster-character {
  width: 180px;
  height: 200px;
  display: block;
  margin: 0 auto;
  object-fit: contain;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.35));
}
</style>
