import { createRouter, createWebHistory } from 'vue-router'
import { isLoggedIn } from '../auth'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import NewTripView from '../views/NewTripView.vue'
import TripView from '../views/TripView.vue'
import { ensureSession } from '../api.js'

const routes = [
  { path: '/viagem/:id', component: TripView, meta: { requiresAuth: true } },
  { path: '/nova-viagem', component: NewTripView, meta: { requiresAuth: true } },
  { path: '/login', component: LoginView, meta: { guestOnly: true } },
  { path: '/', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to) => {
  await ensureSession()
  if (to.meta.requiresAuth && !isLoggedIn.value) return '/login'
  if (to.meta.guestOnly && isLoggedIn.value) return '/'
})

export default router