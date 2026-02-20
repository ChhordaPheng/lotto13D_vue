import './assets/main.css'

import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import EN from '@/locales/en.json'
import KH from '@/locales/kh.json'

const app = createApp(App)
const i18n = createI18n({
    legacy: false, 
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
        en: EN,
        kh: KH
    }
})

app.use(createPinia())
app.use(router)
app.use(i18n)
app.mount('#app')
