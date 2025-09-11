<template>
      <div>
        <nav class= "bg-gray-800 p-4 text-white flex space-x-4">
        <router-link to="/dashboard" class="hover:underline">Home</router-link>  &nbsp;
        <router-link to="/wilayah" class="hover:underline">Wilayah</router-link> &nbsp;
        </nav>  

        <div class="p-6">
            <h1 class="text-2xl font-bold">Home Page</h1>
            <p>Selamat datang <span ref="userLogins"></span>di Dashboard.</p>
            <br />
            <hr>
            <br />
            <p><button @click="logout" class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition">Logout</button></p>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
const router = useRouter()
const wilayahs = ref([])
const userLogins = ref(null);

onMounted(async () => {
  const res = await fetch("https://laravel.rifhandi.com/api/userslogin")
  wilayahs.value = await res.json()
  userLogins.value.innerHTML = `[<b>${localStorage.getItem('userEmail')}</b>] `
})

const logout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    router.push("/")  
}
</script>