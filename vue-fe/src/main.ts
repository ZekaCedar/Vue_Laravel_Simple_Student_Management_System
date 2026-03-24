import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'
import InputNumber from 'primevue/inputnumber'
import Select from 'primevue/select'

const app = createApp(App)

app.use(router)

app.use(PrimeVue, {
    theme: {
      preset: Aura
    }
  })

app.component('InputNumber', InputNumber)

app.component('Select', Select)

app.mount('#app')
