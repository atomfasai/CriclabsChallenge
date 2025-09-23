import { createRouter, createWebHistory } from 'vue-router'
import DataMapping from '../pages/DataMapping.vue'

const routes = [
  { path: '/', component: DataMapping }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
