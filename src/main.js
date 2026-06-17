import { createApp } from 'vue'
import App from './App.vue'
import './styles/main.css'
import { initAnalytics } from './utils/analytics.js'
import { setupShareMeta } from './utils/wechat.js'

initAnalytics()
setupShareMeta()

createApp(App).mount('#app')
