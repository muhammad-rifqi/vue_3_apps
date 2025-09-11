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
            <br>
            <p><button @click="logout" class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition">Logout</button></p>
            <br />
            <h1 class="text-2xl font-bold mb-4">Daftar Wilayah</h1>
            <hr>
            <br>
            <div class="overflow-x-auto">
            <table class="min-w-full border border-gray-200 rounded-lg shadow">
                <thead class="bg-gray-100">
                <tr>
                    <th class="px-4 py-2 border">ID</th>
                    <th class="px-4 py-2 border">Name</th>
                    <th class="px-4 py-2 border">Wilayah</th>
                    <th class="px-4 py-2 border">Coordinate</th>
                    <th class="px-4 py-2 border">Created At</th>
                    <th class="px-4 py-2 border">Updated At</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="wil in wilayahs" :key="wil.id" class="hover:bg-gray-50">
                    <td class="px-4 py-2 border">{{ wil.id }}</td>
                    <td class="px-4 py-2 border">{{ wil.name }}</td>
                    <td class="px-4 py-2 border">{{ wil.wilayah }}</td>
                    <td class="px-4 py-2 border">{{ wil.coordinate }}</td>
                    <td class="px-4 py-2 border">{{ wil.created_at }}</td>
                    <td class="px-4 py-2 border">{{ wil.updated_at }}</td>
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
const wilayahs = ref([])
const userLogins = ref(null);

onMounted(async () => {
  const res = await fetch("https://laravel.rifhandi.com/api/points")
  wilayahs.value = await res.json()
  userLogins.value.innerHTML = `[<b>${localStorage.getItem('userEmail')}</b>] `
})

const logout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    router.push("/")  
}
</script>