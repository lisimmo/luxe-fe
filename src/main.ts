import {ApiClient} from "@/apis/commons.ts";
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import { createHead } from '@vueuse/head'
// @ts-ignore
import {MqResponsive, Vue3Mq} from "vue3-mq";
import Toast, {POSITION} from "vue-toastification";
import './style.css'
import "vue-toastification/dist/index.css";
import App from './App.vue'
import router from './router'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
const head = createHead();

ApiClient.initialize();

app.use(Vue3Mq, {
    breakpoints: {
        mobile: 0,
        tablet: 481,
        laptop: 769,
        desktop: 1025
    }
});
app.component('mq-responsive', MqResponsive);

// Check if the device is mobile
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

app.use(Toast, {
    position: isMobile ? POSITION.BOTTOM_RIGHT : POSITION.TOP_RIGHT,
    transition: 'Vue-Toastification__fade',
    maxToasts: 5,
    newestOnTop: true,
    timeout: 5000,
    closeOnClick: true,
    pauseOnFocusLoss: true,
    pauseOnHover: true,
    draggable: true,
    draggablePercent: 0.6,
    showCloseButtonOnHover: false,
    hideProgressBar: false,
    closeButton: 'button',
    icon: true,
    rtl: false
});
app.use(router)
app.use(pinia)
app.use(head)

app.mount('#app')
