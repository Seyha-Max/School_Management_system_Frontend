<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-logo">
        <i class="fas fa-graduation-cap"></i>
      </div>
      <h1>School Management</h1>
      <p class="subtitle">Sign in to your account</p>

      <div v-if="error" class="alert alert-danger">{{ error }}</div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="form.email" type="email" class="form-control" placeholder="admin@school.com" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input v-model="form.password" type="password" class="form-control" placeholder="••••••••" required />
        </div>
        <button type="submit" class="btn btn-primary w-100" :disabled="auth.loading.value">
          <span v-if="auth.loading.value" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="fas fa-sign-in-alt me-2"></i>
          Sign In
        </button>
      </form>

      <div class="auth-links">
        <router-link to="/register">Create account</router-link>
        &nbsp;·&nbsp;
        <router-link to="/reset-password">Reset password</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/authStore.js'

const router = useRouter()
const auth = useAuth()
const error = computed(() => auth.error.value)

const form = reactive({ email: '', password: '' })

const handleLogin = async () => {
  const result = await auth.login(form.email, form.password)
  if (result.success) router.push('/')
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
  border-radius: 16px;
  box-shadow: 0 16px 48px rgba(0,0,0,0.25);
  width: 100%;
  max-width: 420px;
  padding: 2.5rem 2rem;
  text-align: center;
}

.login-logo {
  width: 72px;
  height: 72px;
  background: linear-gradient(135deg, #003366, #0099cc);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 2rem;
  color: white;
}

.login-card h1 {
  color: #003366;
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.subtitle {
  color: #666;
  margin-bottom: 1.75rem;
  font-size: 0.9rem;
}

.form-label {
  color: #003366;
  font-weight: 600;
  text-align: left;
  display: block;
}

.btn-primary {
  background: #003366;
  border-color: #003366;
  padding: 0.65rem;
  font-weight: 600;
  transition: background 0.2s;
}
.btn-primary:hover { background: #004488; border-color: #004488; }

.auth-links {
  margin-top: 1.25rem;
  font-size: 0.875rem;
}
.auth-links a { color: #003366; font-weight: 600; text-decoration: none; }
.auth-links a:hover { text-decoration: underline; }
</style>
