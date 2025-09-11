<template>
      <div>
        <nav class= "bg-gray-800 p-4 text-white flex space-x-4">
        <router-link to="/" class="hover:underline">Home</router-link>  &nbsp;
        <router-link to="/about" class="hover:underline">About</router-link> &nbsp;
        </nav>  

        <div class="p-6">
            <h1 class="text-2xl font-bold">Home Page</h1>
            <p>Selamat datang <span ref="userLogins"></span>di Dashboard.</p>
            <br />
            <p><button @click="logout" class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition">Logout</button></p>
            
            <h1 class="text-2xl font-bold mb-4">User Table</h1>

            <div class="overflow-x-auto">
            <table class="min-w-full border border-gray-200 rounded-lg shadow">
                <thead class="bg-gray-100">
                <tr>
                    <th class="px-4 py-2 border">ID</th>
                    <th class="px-4 py-2 border">Name</th>
                    <th class="px-4 py-2 border">Email</th>
                    <th class="px-4 py-2 border">City</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50">
                    <td class="px-4 py-2 border">{{ user.id }}</td>
                    <td class="px-4 py-2 border">{{ user.name }}</td>
                    <td class="px-4 py-2 border">{{ user.email }}</td>
                    <td class="px-4 py-2 border">{{ user.address.city }}</td>
                </tr>
                </tbody>
            </table>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
const router = useRouter()
const users = ref([])
const userLogins = ref(null);

onMounted(async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  users.value = await res.json()
  userLogins.value.innerHTML = `[<b>${localStorage.getItem('userEmail')}</b>] `
})

const logout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    router.push("/")  
}
</script>