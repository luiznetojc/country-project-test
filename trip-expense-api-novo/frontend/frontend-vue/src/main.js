import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { setUnauthorizedHandler } from './api'
import './assets/style.css'

setUnauthorizedHandler(() => router.push('/login'))

createApp(App).use(router).mount('#app')