<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg">
      <h2 class="text-2xl font-bold text-center text-gray-700 mb-6">Login</h2>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- Email -->
        <div>
          <label class="block text-gray-600 font-medium mb-1">Email</label>
          <input 
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Masukkan email"
          />
        </div>

        <!-- Password -->
        <div>
          <label class="block text-gray-600 font-medium mb-1">Password</label>
          <input 
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Masukkan password"
          />
        </div>

        <!-- Error -->
        <p v-if="errorMessage" class="text-red-500 text-sm">{{ errorMessage }}</p>

        <!-- Button -->
        <button 
          type="submit"
          class="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const email = ref("")
const password = ref("")
const errorMessage = ref("")

const handleLogin = () => {
  try {
      // Request ke API login
      const res = await axios.post("https://example.com/api/login", {
        email: email.value,
        password: password.value
      })

      // Misal API balikin token & data user
      if (res.data.success) {
        localStorage.setItem("isLoggedIn", "true")
        localStorage.setItem("userEmail", res.data.user.email)
        localStorage.setItem("token", res.data.token) // kalau API pakai JWT

        router.push("/dashboard")
      } else {
        errorMessage.value = res.data.message || "Email atau Password salah!"
      }
    } catch (err) {
      errorMessage.value = "Gagal login, cek koneksi atau server!"
      console.error(err)
    }
}
</script>
