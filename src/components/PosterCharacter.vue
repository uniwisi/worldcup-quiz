<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
})

const src = computed(() => `${import.meta.env.BASE_URL}characters/${props.id}.svg`)
</script>

<template>
  <img
    class="poster-character"
    :src="src"
    :alt="`${id} 球迷人格形象`"
    draggable="false"
  />
</template>

<style scoped>
.poster-character {
  width: 160px;
  height: 176px;
  display: block;
  margin: 0 auto;
  object-fit: contain;
}
</style>
