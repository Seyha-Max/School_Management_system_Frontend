<template>
  <div class="login-container">
    <div class="login-card">
      <h1><i class="fas fa-school"></i> SMS</h1>
      <p class="subtitle">Sign in with your Laravel account</p>

      <div v-if="loginError" class="alert alert-danger" role="alert">
        {{ loginError }}
      </div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="email" class="form-label">Email Address</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="form-control"
            placeholder="Enter your email"
            autocomplete="email"
            required
          >
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="form-control"
            placeholder="Enter your password"
            autocomplete="current-password"
            required
          >
        </div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="fas fa-sign-in-alt me-2"></i>
          Login
        </button>
      </form>

      <div class="auth-links">
        <router-link to="/register">Create account</router-link>
        <router-link to="/reset-password">Reset password</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/authStore.js'

const router = useRouter()
const auth = useAuth()

const email = ref('')
const password = ref('')
const loginError = ref('')

const loading = computed(() => auth.loading.value)

const handleLogin = async () => {
  loginError.value = ''

  const result = await auth.login(email.value, password.value)

  if (result.success) {
    router.push('/')
  } else {
    loginError.value = result.message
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
  max-width: 430px;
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
  font-size: 0.95rem;
}

.form-label {
  color: #003366;
  font-weight: 600;
}

.form-control {
  border-radius: 6px;
  border: 2px solid #e9ecef;
}

.btn-primary {
  width: 100%;
  padding: 0.75rem;
}

.auth-links {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.25rem;
  font-size: 0.9rem;
}

.auth-links a {
  color: #003366;
  text-decoration: none;
  font-weight: 600;
}

@media (max-width: 576px) {
  .login-card {
    padding: 1.5rem;
  }
}
</style>
