<template>
  <div id="app">
    <Navbar v-if="auth.isLoggedIn.value" @toggleSidebar="sidebarOpen = !sidebarOpen" />
    <Sidebar v-if="auth.isLoggedIn.value" :sidebarOpen="sidebarOpen" @toggle="sidebarOpen = !sidebarOpen" />
    <div :class="['main-content', { 'expanded': !auth.isLoggedIn.value || !sidebarOpen }]">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuth } from './stores/authStore.js'
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'

const auth = useAuth()
const sidebarOpen = ref(true)

onMounted(() => {
  auth.initializeAuth()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
</style>
