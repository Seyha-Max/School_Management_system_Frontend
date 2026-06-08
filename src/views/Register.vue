<template>
  <div class="login-container">
    <div class="login-card">
      <h1><i class="fas fa-user-plus"></i> Register</h1>
      <p class="subtitle">Create a user in the Laravel database</p>

      <div v-if="message.text" :class="['alert', message.type === 'success' ? 'alert-success' : 'alert-danger']">
        {{ message.text }}
      </div>

      <form @submit.prevent="handleRegister">
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input v-model="form.name" type="text" class="form-control" required>
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="form.email" type="email" class="form-control" required>
        </div>

        <div class="mb-3">
          <label class="form-label">Password</label>
          <input v-model="form.password" type="password" class="form-control" minlength="6" required>
        </div>

        <div class="mb-3">
          <label class="form-label">Role</label>
          <select v-model="form.role_id" class="form-select" required>
            <option value="">Select role</option>
            <option v-for="role in roles" :key="role.id" :value="role.id">
              {{ role.role_name }}
            </option>
          </select>
        </div>

        <div class="mb-3">
          <label class="form-label">Status</label>
          <select v-model="form.status" class="form-select" required>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="fas fa-save me-2"></i>
          Register
        </button>
      </form>

      <div class="auth-links">
        <router-link to="/login">Back to login</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/authStore.js'

const router = useRouter()
const auth = useAuth()

const form = reactive({
  name: '',
  email: '',
  password: '',
  role_id: '',
  status: 'active'
})

const message = ref({ type: '', text: '' })
const roles = computed(() => auth.roles.value)
const loading = computed(() => auth.loading.value)

onMounted(async () => {
  await auth.loadRoles()
})

const handleRegister = async () => {
  message.value = { type: '', text: '' }

  const result = await auth.register({
    ...form,
    role_id: Number(form.role_id)
  })

  if (!result.success) {
    message.value = { type: 'error', text: result.message }
    return
  }

  message.value = { type: 'success', text: result.message }
  setTimeout(() => router.push('/login'), 700)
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
