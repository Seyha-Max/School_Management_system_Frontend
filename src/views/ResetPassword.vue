<template>
  <div class="login-container">
    <div class="login-card">
      <h1><i class="fas fa-key"></i> Reset Password</h1>
      <p class="subtitle">Update a database user password</p>

      <div v-if="message.text" :class="['alert', message.type === 'success' ? 'alert-success' : 'alert-danger']">
        {{ message.text }}
      </div>

      <form @submit.prevent="handleReset">
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="form.email" type="email" class="form-control" required>
        </div>

        <div class="mb-3">
          <label class="form-label">New Password</label>
          <input v-model="form.password" type="password" class="form-control" minlength="8" required>
          <small class="text-muted">At least 8 characters for the current user update endpoint.</small>
        </div>

        <div class="mb-3">
          <label class="form-label">Confirm Password</label>
          <input v-model="form.confirmPassword" type="password" class="form-control" minlength="8" required>
        </div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="fas fa-save me-2"></i>
          Reset Password
        </button>
      </form>

      <div class="auth-links">
        <router-link to="/login">Back to login</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useAuth } from '../stores/authStore.js'

const auth = useAuth()

const form = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

const message = ref({ type: '', text: '' })
const loading = computed(() => auth.loading.value)

const handleReset = async () => {
  message.value = { type: '', text: '' }

  if (form.password !== form.confirmPassword) {
    message.value = { type: 'error', text: 'Passwords do not match.' }
    return
  }

  const result = await auth.resetPassword(form.email, form.password)

  message.value = {
    type: result.success ? 'success' : 'error',
    text: result.message
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #003366 0%, #0099cc 100%);
  padding: 1rem;
}

.login-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 460px;
  padding: 2rem;
}

.login-card h1 {
  color: #003366;
  text-align: center;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
}

.form-label {
  color: #003366;
  font-weight: 600;
}

.btn-primary {
  width: 100%;
  padding: 0.75rem;
}

.auth-links {
  margin-top: 1.25rem;
  text-align: center;
}

.auth-links a {
  color: #003366;
  font-weight: 600;
  text-decoration: none;
}
</style>
