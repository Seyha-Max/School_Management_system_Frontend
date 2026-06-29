<template>
  <div>
    <h1 class="page-title">
      <i class="fas fa-user-edit"></i> Edit Teacher
    </h1>

    <div v-if="loading" class="alert alert-info">Loading teacher...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-if="teacher" class="card shadow-sm" style="border: none; max-width: 700px;">
      <div class="card-header" style="background: #003366; color: white;">
        Teacher Information
      </div>

      <div class="card-body">
        <form @submit.prevent="updateTeacher">

          <!-- Name -->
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

          <!-- Contact -->
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Phone *</label>
              <input v-model="form.phone" type="tel" class="form-control" required />
            </div>

            <div class="col-md-6 mb-3">
              <label class="form-label">Gender *</label>
              <select v-model="form.gender" class="form-select" required>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <!-- DOB -->
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Date of Birth</label>
              <input v-model="form.dob" type="date" class="form-control" />
            </div>
          </div>

          <!-- Address -->
          <div class="mb-3">
            <label class="form-label">Address</label>
            <input v-model="form.address" type="text" class="form-control" />
          </div>

          <!-- Buttons -->
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-save me-2"></i>
              Update Teacher
            </button>

            <router-link to="/teachers" class="btn btn-secondary">
              Cancel
            </router-link>
          </div>

        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const route = useRoute()
const router = useRouter()
const data = useDataStore()

const loading = ref(false)
const saving = ref(false)
const error = ref('')
const teacher = ref(null)

// ✅ FIXED FORM (NO EMAIL HERE)
const form = reactive({
  firstname: '',
  lastname: '',
  phone: '',
  gender: '',
  dob: '',
  address: ''
})

// Load teacher
const loadTeacher = async () => {
  loading.value = true
  error.value = ''

  try {
    await data.fetchTeachers()

    const id = parseInt(route.params.id)

    teacher.value = data.teachers.value.find(t => t.id === id)

    if (!teacher.value) {
      error.value = 'Teacher not found.'
      return
    }

    // map data correctly
    form.firstname = teacher.value.firstname ?? ''
    form.lastname = teacher.value.lastname ?? ''
    form.phone = teacher.value.phone ?? ''
    form.gender = teacher.value.gender ?? ''
    form.dob = teacher.value.dob ?? ''
    form.address = teacher.value.address ?? ''

  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load teacher.')
  } finally {
    loading.value = false
  }
}

// Update teacher
const updateTeacher = async () => {
  saving.value = true
  error.value = ''

  try {
    await data.updateTeacher(route.params.id, form)
    router.push('/teachers')
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to update teacher.')
  } finally {
    saving.value = false
  }
}

onMounted(loadTeacher)
</script>

<style scoped>
.page-title {
  color: #003366;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.form-label {
  color: #003366;
  font-weight: 600;
}
</style>