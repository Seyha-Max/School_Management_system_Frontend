<template>
  <div class="login-container">
    <div class="login-card">
      <h1><i class="fas fa-school"></i> SMS</h1>
      <p class="subtitle">School Management System</p>

      <div v-if="loginError" class="alert alert-danger alert-dismissible fade show" role="alert">
        {{ loginError }}
        <button type="button" class="btn-close" @click="loginError = ''"></button>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="email" class="form-label">Email Address</label>
          <input 
            type="email" 
            class="form-control" 
            id="email" 
            v-model="email"
            placeholder="Enter your email"
            required
          >
          <small class="text-muted d-block mt-1">Demo: admin@school.com</small>
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input 
            type="password" 
            class="form-control" 
            id="password" 
            v-model="password"
            placeholder="Enter your password"
            required
          >
          <small class="text-muted d-block mt-1">Demo: admin123</small>
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.75rem;">
          <i class="fas fa-sign-in-alt me-2"></i>Login
        </button>
      </form>

      <div class="mt-4">
        <p class="mb-3 text-center fw-bold">Quick Demo Logins:</p>
        <div class="list-group">
          <button 
            v-for="user in availableRoles" 
            :key="user.email"
            @click="quickLogin(user.email)"
            class="list-group-item list-group-item-action text-start"
            style="border: 1px solid #E9ECEF; cursor: pointer;"
          >
            <small>{{ user.name }}</small>
            <br>
            <tiny style="font-size: 0.75rem; color: #999;">{{ user.role }}</tiny>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/authStore.js'

const router = useRouter()
const auth = useAuth()

const email = ref('')
const password = ref('')
const loginError = ref('')

const availableRoles = computed(() => auth.availableRoles.value)

onMounted(() => {
  // Pre-fill with admin credentials for demo
  email.value = 'admin@school.com'
  password.value = 'admin123'
})

const handleLogin = () => {
  const result = auth.login(email.value, password.value)
  if (result.success) {
    router.push('/')
  } else {
    loginError.value = result.message
  }
}

const quickLogin = (userEmail) => {
  const user = auth.availableRoles.value.find(u => u.email === userEmail)
  email.value = userEmail
  password.value = auth.availableRoles.value.find(u => u.email === userEmail)?.role + '123'
  
  // Adjust password
  const roleMap = {
    'admin': 'admin123',
    'teacher': 'teacher123',
    'student': 'student123',
    'parent': 'parent123',
    'accountant': 'accountant123',
    'receptionist': 'receptionist123'
  }
  
  password.value = roleMap[user.role]
  
  setTimeout(() => {
    handleLogin()
  }, 300)
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #003366 0%, #0099CC 100%);
  padding: 1rem;
}

.login-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 450px;
  padding: 2rem;
}

.login-card h1 {
  color: #003366;
  text-align: center;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.login-card .subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
  font-size: 0.9rem;
}

.form-label {
  color: #003366;
  font-weight: 600;
}

.form-control {
  border-radius: 6px;
  border: 2px solid #E9ECEF;
}

.form-control:focus {
  border-color: #0099CC;
  box-shadow: 0 0 0 0.2rem rgba(0, 153, 204, 0.25);
}

.list-group-item {
  padding: 0.75rem 1rem;
  margin-bottom: 0.5rem;
  border-radius: 6px;
  transition: all 0.3s;
}

.list-group-item:hover {
  background-color: #F8F9FA;
  transform: translateX(5px);
}

tiny {
  color: #999;
}

@media (max-width: 576px) {
  .login-card {
    padding: 1.5rem;
    max-width: 350px;
  }

  .login-card h1 {
    font-size: 1.5rem;
  }
}
</style>
