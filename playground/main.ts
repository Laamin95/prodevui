import { createApp } from 'vue'
import '../src/assets/tailwind.css'
import App from './App.vue'
import router from './router'
import ui, { defineUiConfig } from '../src/index'
import './docs/docs.css'
import DocExample from './docs/components/DocExample.vue'
import DocSection from './docs/components/DocSection.vue'

// Example: customize ProdevUI defaults
const config = defineUiConfig({
  defaults: {
    rounded: 'lg',
  },
  // Per-component overrides
  // components: {
  //   Button: { rounded: 'full' },
  // }
})

const app = createApp(App)
app.use(router)
app.use(ui, config)
// Used by playground/examples/*.vue to frame each demo with Preview / Code tabs
app.component('DocExample', DocExample)
app.component('DocSection', DocSection)
app.mount('#app')
