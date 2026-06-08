<template>
  <div>
    <h1 class="page-title"><i class="fas fa-lock"></i> Change Password</h1>
    
    <div class="card shadow-sm" style="border: none; max-width: 500px;">
      <div class="card-header" style="background: #003366; color: white;">
        Update Your Password
      </div>
      <div class="card-body">
        <form @submit.prevent="changePassword">
          <div class="mb-3">
            <label class="form-label">Current Password *</label>
            <input v-model="form.currentPassword" type="password" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">New Password *</label>
            <input v-model="form.newPassword" type="password" class="form-control" required>
            <small class="text-muted">At least 8 characters</small>
          </div>
          <div class="mb-3">
            <label class="form-label">Confirm Password *</label>
            <input v-model="form.confirmPassword" type="password" class="form-control" required>
          </div>

          <div v-if="message" :class="['alert', message.type === 'success' ? 'alert-success' : 'alert-danger']">
            {{ message.text }}
          </div>

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-save me-2"></i>Change Password
            </button>
            <router-link to="/" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '../stores/authStore.js'

const form = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const message = ref(null)
const auth = useAuth()

const changePassword = async () => {
  if (form.value.newPassword.length < 8) {
    message.value = { type: 'error', text: 'Password must be at least 8 characters' }
    return
  }

  if (form.value.newPassword !== form.value.confirmPassword) {
    message.value = { type: 'error', text: 'Passwords do not match' }
    return
  }

  const result = await auth.changePassword(auth.currentUser.value, form.value.newPassword)

  message.value = {
    type: result.success ? 'success' : 'error',
    text: result.message
  }

  if (result.success) {
    form.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
  }
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
.form-label { color: #003366; font-weight: 600; }
.form-control:focus { border-color: #0099CC; box-shadow: 0 0 0 0.2rem rgba(0, 153, 204, 0.25); }
</style>
