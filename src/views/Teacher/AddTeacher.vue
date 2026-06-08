<template>
  <div>
    <h1 class="page-title">
      <i class="fas fa-user-plus"></i>
      Add New Teacher
    </h1>

    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">
        Teacher Information
      </div>
      <div class="card-body">
        <form @submit.prevent="addTeacher">
          <div class="mb-3">
            <label class="form-label">Teacher Name *</label>
            <input v-model="form.name" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Email *</label>
            <input v-model="form.email" type="email" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Subject *</label>
            <select v-model="form.subject" class="form-select" required>
              <option value="">Select Subject</option>
              <option value="Mathematics">Mathematics</option>
              <option value="English">English</option>
              <option value="Science">Science</option>
              <option value="History">History</option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Qualification *</label>
            <input v-model="form.qualification" type="text" class="form-control" placeholder="e.g., B.Tech, M.Ed" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Experience (years) *</label>
            <input v-model.number="form.experience" type="number" class="form-control" required>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-save me-2"></i>Add Teacher
            </button>
            <router-link to="/teachers" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const router = useRouter()
const data = useDataStore()

const form = ref({
  name: '',
  email: '',
  subject: '',
  qualification: '',
  experience: 0,
  status: 'active',
  avatar: ''
})

const addTeacher = async () => {
  try {
    await data.addTeacher(form.value)
    router.push('/teachers')
  } catch (err) {
    alert(apiErrorMessage(err, 'Unable to add teacher.'))
  }
}
</script>

<style scoped>
.page-title {
  color: #003366;
  font-weight: 700;
  margin-bottom: 2rem;
}

.form-label {
  color: #003366;
  font-weight: 600;
}
</style>
