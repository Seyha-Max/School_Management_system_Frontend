<template>
  <div>
    <h1 class="page-title"><i class="fas fa-user-plus"></i> Add New Teacher</h1>

    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="card shadow-sm" style="border: none; max-width: 700px;">
      <div class="card-header" style="background: #003366; color: white;">Teacher Information</div>
      <div class="card-body">
        <form @submit.prevent="addTeacher">
          <div class="mb-3">
            <label class="form-label">Linked User *</label>
            <select v-model="form.user_id" class="form-select">
              <option value="">Select user (optional)</option>
              <option v-for="user in users" :key="user.id" :value="user.id">
                {{ user.name }} - {{ user.email }}
              </option>
            </select>
          </div>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Firstname *</label>
              <input v-model="form.firstname" type="text" class="form-control" required />
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Lastname *</label>
              <input v-model="form.lastname" type="text" class="form-control" required />
            </div>
          </div>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Email *</label>
              <input v-model="form.email" type="email" class="form-control" required />
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Phone *</label>
              <input v-model="form.phone" type="tel" class="form-control" required />
            </div>
          </div>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Gender *</label>
              <select v-model="form.gender" class="form-select" required>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Date of Birth</label>
              <input v-model="form.dob" type="date" class="form-control" />
            </div>
          </div>
          <div class="mb-3">
            <label class="form-label">Address</label>
            <input v-model="form.address" type="text" class="form-control" />
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-save me-2"></i>Add Teacher
            </button>
            <router-link to="/teachers" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const router = useRouter()
const data = useDataStore()
const saving = ref(false)
const error = ref('')

const form = reactive({
  user_id: '', firstname: '', lastname: '', email: '',
  phone: '', gender: '', dob: '', address: ''
})

const users = computed(() => data.users.value)

onMounted(() => data.fetchUsers())

const addTeacher = async () => {
  saving.value = true
  error.value = ''
  try {
    await data.addTeacher({ ...form })
    router.push('/teachers')
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to add teacher.')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
