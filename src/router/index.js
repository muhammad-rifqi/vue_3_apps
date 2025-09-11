import { createRouter, createWebHistory } from "vue-router"
import HomePage from "../components/home/HomePage.vue"
import AboutPage from "../components/about/AboutPage.vue"
import LoginPage from "../components/login/LoginPage.vue"
import DashboardPage from "../components/dashboard/DashboardPage.vue"
import WilayahPage from "../components/wilayahs/WilayahPage.vue"

const routes = [
  {
    path: "/home",
    name: "Home",
    component: HomePage,
    meta: { requiresAuth: true } // butuh login
  },
  {
    path: "/about",
    name: "About",
    component: AboutPage,
    meta: { requiresAuth: true }
  },
    {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardPage,
    meta: { requiresAuth: true }
  },
    {
    path: "/wilayah",
    name: "Wilayah",
    component: WilayahPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/',
    name: 'Login',
    component: LoginPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn")
  if (to.meta.requiresAuth && !isLoggedIn) {
    next("/") 
  } else {
    next() 
  }
})

export default router
