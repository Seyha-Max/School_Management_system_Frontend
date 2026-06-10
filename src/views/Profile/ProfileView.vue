<template>
  <div>
    <h1 class="page-title"><i class="fas fa-id-card"></i> My Profile</h1>
    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">Account Information</div>
      <div class="card-body">
        <div v-if="user" class="profile-info">
          <div class="avatar-circle mb-3">
            {{ initials }}
          </div>
          <div class="mb-3">
            <label class="form-label">Name</label>
            <p class="form-control-plaintext">{{ user.name || '—' }}</p>
          </div>
          <div class="mb-3">
            <label class="form-label">Email</label>
            <p class="form-control-plaintext">{{ user.email || '—' }}</p>
          </div>
          <div class="mb-3">
            <label class="form-label">Role</label>
            <p class="form-control-plaintext">{{ user.role || user.role_name || '—' }}</p>
          </div>
          <router-link to="/change-password" class="btn btn-primary">
            <i class="fas fa-lock me-2"></i>Change Password
          </router-link>
        </div>
        <div v-else class="text-muted">No user information available.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '../../stores/authStore.js'

const auth = useAuth()
const user = computed(() => auth.currentUser.value)
const initials = computed(() => {
  const name = user.value?.name || user.value?.email || 'U'
  return name.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase()
})
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem; }
.form-label { color: #003366; font-weight: 600; margin-bottom: 0.15rem; }
.form-control-plaintext { color: #333; font-size: 1rem; padding: 0; border: none; }
.avatar-circle {
  width: 80px; height: 80px;
  background: linear-gradient(135deg, #003366, #0099cc);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: white; font-size: 1.6rem; font-weight: 700;
}
.profile-info { display: flex; flex-direction: column; }
</style>
