<template>
  <div v-if="teacher">
    <h1 class="page-title">
      <i class="fas fa-user-edit"></i>
      Edit Teacher
    </h1>

    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">
        Teacher Information
      </div>
      <div class="card-body">
        <form @submit.prevent="updateTeacher">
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
            <input v-model="form.subject" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Qualification *</label>
            <input v-model="form.qualification" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Experience (years) *</label>
            <input v-model.number="form.experience" type="number" class="form-control" required>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-save me-2"></i>Update Teacher
            </button>
            <router-link to="/teachers" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const router = useRouter()
const route = useRoute()
const data = useDataStore()

const form = ref({
  name: '',
  email: '',
  subject: '',
  qualification: '',
  experience: 0
})

const teacher = ref(null)

onMounted(async () => {
  const id = parseInt(route.params.id)

  if (!data.teachers.value.length) {
    try {
      await data.fetchTeachers()
    } catch (err) {
      console.error('Unable to load teachers', err)
    }
  }

  teacher.value = data.teachers.value.find(t => t.id === id)
  if (teacher.value) {
    form.value = { ...teacher.value }
  }
})

const updateTeacher = async () => {
  const id = parseInt(route.params.id)
  try {
    await data.updateTeacher(id, form.value)
    router.push('/teachers')
  } catch (err) {
    alert(apiErrorMessage(err, 'Unable to update teacher.'))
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
