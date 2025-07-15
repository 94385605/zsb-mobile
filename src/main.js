import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Vant from 'vant'
import 'vant/lib/index.css'
import 'amfe-flexible' // 移动端适配

// 设置根字体大小
function setRem() {
  const baseSize = 37.5 // 设计稿宽度/10
  const scale = document.documentElement.clientWidth / 375 // 设计稿宽度
  document.documentElement.style.fontSize = baseSize * Math.min(scale, 2) + 'px'
}

// 初始化
setRem()
window.addEventListener('resize', setRem)

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/registration'
    },
    {
      path: '/registration',
      name: 'Registration',
      component: () => import('@/views/RegistrationForm.vue')
    },
    {
      path: '/intention',
      name: 'Intention',
      component: () => import('@/views/IntentionForm.vue')
    }
  ]
})

// 创建Vue实例
const app = createApp(App)

// 使用Vant和路由
app.use(Vant)
app.use(router)

// 挂载应用
app.mount('#app')
