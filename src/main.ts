import './assets/main.css'
import { createPinia } from 'pinia'

import { createApp } from 'vue'
import App from './App.vue'
import { PrimeVue } from '@primevue/core'
import Aura from '@primeuix/themes/aura'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.mount('#app')

app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
})
