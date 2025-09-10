import { createRouter, createWebHistory } from "vue-router"
import HomePage from "../components/home/HomePage.vue"
import AboutPage from "../components/about/AboutPage.vue"
import LoginPage from "../components/login/LoginPage.vue"

const routes = [
  {
    path: "/",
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
    path: '/login',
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
    next("/login") 
  } else {
    next() 
  }
})

export default router
