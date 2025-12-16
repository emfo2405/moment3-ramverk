import { createRouter, createWebHistory } from 'vue-router'
import startView from '@/views/startView.vue'
import infoView from '@/views/infoView.vue'
import hobbyView from '@/views/hobbyView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: "/",
    name: "start",
    component: startView
  },
  {
    path: "/info",
    name: "info",
    component: infoView
  },
  {
    path: "/hobby",
    name: "hobby",
    component: hobbyView
  }],
})

export default router
