<script setup>
import { ref, onMounted, watch } from 'vue'
import WelcomePage from './components/WelcomePage.vue'
import QuizPage from './components/QuizPage.vue'
import ResultPage from './components/ResultPage.vue'
import WechatTip from './components/WechatTip.vue'
import { calculateResult, personalities } from './data/quiz.js'
import { trackPageView, trackEvent } from './utils/analytics.js'
import { setupShareMeta } from './utils/wechat.js'

const step = ref('welcome')
const answers = ref([])
const result = ref(null)

function startQuiz() {
  answers.value = []
  step.value = 'quiz'
  trackEvent('quiz_start')
}

function onAnswer(optionIndex) {
  answers.value.push(optionIndex)
}

function onQuizComplete() {
  result.value = calculateResult(answers.value)
  step.value = 'result'
  const url = new URL(window.location.href)
  url.searchParams.set('r', result.value.id)
  history.replaceState(null, '', url.toString())
  trackEvent('quiz_complete', { result: result.value.id })
}

function restart() {
  result.value = null
  answers.value = []
  step.value = 'welcome'
  const url = new URL(window.location.href)
  url.searchParams.delete('r')
  history.replaceState(null, '', url.toString())
  setupShareMeta()
}

watch(step, (page) => {
  trackPageView(page, result.value ? { result: result.value.id } : {})
})

onMounted(() => {
  setupShareMeta()
  const params = new URLSearchParams(window.location.search)
  const resultId = params.get('r')
  if (resultId && personalities[resultId]) {
    result.value = personalities[resultId]
    step.value = 'result'
  }
  trackPageView(step.value, result.value ? { result: result.value.id } : {})
})
</script>

<template>
  <div class="app">
    <WechatTip />
    <div class="bg-pattern"></div>
    <WelcomePage v-if="step === 'welcome'" @start="startQuiz" />
    <QuizPage
      v-else-if="step === 'quiz'"
      :answers="answers"
      @answer="onAnswer"
      @complete="onQuizComplete"
    />
    <ResultPage v-else-if="step === 'result'" :result="result" @restart="restart" />
  </div>
</template>
