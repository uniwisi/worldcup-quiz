<script setup>
import { computed } from 'vue'
import { questions } from '../data/quiz.js'

const props = defineProps({
  answers: { type: Array, required: true },
})

const emit = defineEmits(['answer', 'complete'])

const currentIndex = computed(() => props.answers.length)
const currentQuestion = computed(() => questions[currentIndex.value])
const progress = computed(() => ((currentIndex.value) / questions.length) * 100)
const isLast = computed(() => currentIndex.value === questions.length - 1)

function selectOption(index) {
  emit('answer', index)
  if (isLast.value) {
    setTimeout(() => emit('complete'), 400)
  }
}
</script>

<template>
  <div class="page quiz-page">
    <div class="quiz-header">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <span class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</span>
    </div>

    <transition name="slide" mode="out-in">
      <div :key="currentIndex" class="question-card">
        <p class="question-label">Question {{ currentIndex + 1 }}</p>
        <h2 class="question-text">{{ currentQuestion.text }}</h2>

        <div class="options">
          <button
            v-for="(option, index) in currentQuestion.options"
            :key="index"
            class="option-btn"
            @click="selectOption(index)"
          >
            <span class="option-letter">{{ String.fromCharCode(65 + index) }}</span>
            <span class="option-text">{{ option.text }}</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>
