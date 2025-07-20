import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { createPinia } from 'pinia'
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
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      redirect: '/registration',
    },
    {
      path: '/registration',
      name: 'Registration',
      component: () => import('@/views/RegistrationForm.vue'),
    },
    {
      path: '/intention',
      name: 'Intention',
      component: () => import('@/views/IntentionForm.vue'),
    },
    {
      path: '/select',
      name: 'Select',
      component: () => import('@/views/SelectionList.vue'),
      props: (route) => ({
        type: route.query.type, // 从查询参数中获取 type
      }),
    },
  ],
})

// 导入 Pinia 配置
import pinia from './store'

// 创建Vue实例
const app = createApp(App)

// 使用Vant
app.use(Vant)

// 使用Pinia
app.use(pinia)

// 使用路由
app.use(router)

// 挂载应用
app.mount('#app')
