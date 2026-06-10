<template>
  <nav class="navbar fixed-top">
    <div class="navbar-left">
      <button class="sidebar-toggle" @click="$emit('toggleSidebar')">
        <i class="fas fa-bars"></i>
      </button>
      <span class="brand">
        <i class="fas fa-graduation-cap me-2"></i>
        School Management
      </span>
    </div>
    <div class="navbar-right">
      <span class="user-name">
        <i class="fas fa-user-circle me-1"></i>
        {{ auth.currentUser.value?.name || auth.currentUser.value?.email || 'Admin' }}
      </span>
      <button class="btn-logout" @click="handleLogout">
        <i class="fas fa-sign-out-alt me-1"></i>
        Logout
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useAuth } from '../stores/authStore.js'
import { useRouter } from 'vue-router'

defineEmits(['toggleSidebar'])

const auth = useAuth()
const router = useRouter()

const handleLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  background: #003366;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.25rem;
  height: 60px;
  z-index: 1050;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sidebar-toggle {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  transition: background 0.2s;
}
.sidebar-toggle:hover { background: rgba(255,255,255,0.15); }

.brand {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.user-name {
  font-size: 0.9rem;
  opacity: 0.9;
}

.btn-logout {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.3);
  color: white;
  padding: 0.3rem 0.85rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  transition: background 0.2s;
}
.btn-logout:hover { background: rgba(255,255,255,0.25); }
</style>
