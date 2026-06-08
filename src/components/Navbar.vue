<template>
  <nav class="navbar">
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center w-100">
        <div class="d-flex align-items-center">
          <button class="btn btn-sm btn-light me-2" @click="$emit('toggleSidebar')" style="color: #333;">
            <i class="fas fa-bars"></i>
          </button>
          <span class="navbar-brand">
            <i class="fas fa-school me-2"></i>
            School Management System
          </span>
        </div>

        <div class="d-flex align-items-center gap-3">
          <div class="user-profile" @click="showDropdown = !showDropdown">
            <div class="user-avatar">
              {{ auth.user.value?.avatar || 'U' }}
            </div>
            <div class="d-none d-sm-block">
              <small class="text-white d-block">{{ auth.user.value?.name }}</small>
              <small style="color: rgba(255,255,255,0.8);">{{ formatRole(auth.user.value?.role) }}</small>
            </div>
            <i class="fas fa-chevron-down ms-2"></i>
          </div>

          <div class="dropdown-menu-custom" v-if="showDropdown">
            <router-link to="/" class="dropdown-item">
              <i class="fas fa-home me-2"></i>Dashboard
            </router-link>
            <router-link to="/change-password" class="dropdown-item">
              <i class="fas fa-lock me-2"></i>Change Password
            </router-link>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item" @click="logout" style="background: none; border: none; width: 100%; text-align: left;">
              <i class="fas fa-sign-out-alt me-2"></i>Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/authStore.js'

const router = useRouter()
const auth = useAuth()
const showDropdown = ref(false)

const logout = () => {
  auth.logout()
  router.push('/login')
}

const formatRole = (role) => {
  if (!role) return 'User'
  return role.charAt(0).toUpperCase() + role.slice(1)
}
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #003366 0%, #002244 100%);
  color: white;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 0.5rem 1rem;
  height: 70px;
}

.navbar-brand {
  font-weight: 700;
  font-size: 1.3rem;
  margin: 0;
  color: white;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: background 0.3s;
}

.user-profile:hover {
  background: rgba(255, 255, 255, 0.1);
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
  font-size: 1.2rem;
}

.dropdown-menu-custom {
  position: absolute;
  top: 70px;
  right: 1rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
  z-index: 1001;
  min-width: 200px;
}

.dropdown-item {
  display: block;
  padding: 0.75rem 1rem;
  color: #333;
  text-decoration: none;
  transition: all 0.3s;
  cursor: pointer;
}

.dropdown-item:hover {
  background-color: #F8F9FA;
  color: #003366;
}

.dropdown-divider {
  border-top: 1px solid #E9ECEF;
  margin: 0.5rem 0;
}

@media (max-width: 576px) {
  .navbar-brand {
    font-size: 1rem;
  }

  .d-none {
    display: none !important;
  }

  .d-sm-block {
    display: block !important;
  }
}
</style>
