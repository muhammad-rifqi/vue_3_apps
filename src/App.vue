<template>
  <div>
    <!-- Menu -->
    <!-- <nav class="bg-gray-800 p-4 text-white flex space-x-4"> -->
     <!-- <router-link to="/" class="hover:underline">Home</router-link>  |
      <router-link to="/about" class="hover:underline">About</router-link> |
      <router-link to="/login" class="hover:underline">Login</router-link> | -->
      <!-- <router-link to="/login" v-if="!isLoggedIn" class="hover:underline">Login</router-link> | 
      <button v-if="isLoggedIn" @click="logout">Logout</button> -->
    <!-- </nav> -->

    <!-- Tempat render route -->
    <main class="p-6">
      <router-view />
    </main>
  </div>
</template>
