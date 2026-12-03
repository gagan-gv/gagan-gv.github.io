import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import '@/styles/tokens.css'
import '@/styles/base.css'

const application = createApp(App)

application.use(router)

application.mount('#app')
