//import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import 'bootstrap/dist/js/bootstrap'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

import Footer from './components/Footer.vue'
app.component('Footer', Footer)

import MainContainer from './components/MainContainer.vue'
app.component('MainContainer', MainContainer)

import ContentContainer from './components/ContentContainer.vue'
app.component('ContentContainer', ContentContainer)

import SubpageBanner from './components/SubpageBanner.vue'
app.component('SubpageBanner', SubpageBanner)

app.use(createPinia())
app.use(router)

app.mount('#app')
