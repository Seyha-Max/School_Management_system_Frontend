<template>
  <div v-if="student">
    <h1 class="page-title">
      <i class="fas fa-user-edit"></i>
      Edit Student
    </h1>

    <div class="card shadow-sm" style="border: none; border-radius: 8px; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">
        <i class="fas fa-form"></i> Student Information
      </div>
      <div class="card-body">
        <form @submit.prevent="updateStudent">
          <div class="mb-3">
            <label class="form-label">Student Name *</label>
            <input v-model="form.name" type="text" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Roll Number *</label>
            <input v-model="form.rollNo" type="text" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Email *</label>
            <input v-model="form.email" type="email" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Phone Number *</label>
            <input v-model="form.phone" type="tel" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Class *</label>
            <select v-model="form.class" class="form-select" required>
              <option value="">Select Class</option>
              <option v-for="cls in classes" :key="cls.id" :value="cls.name">
                {{ cls.name }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label">Status</label>
            <select v-model="form.status" class="form-select">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-save me-2"></i>Update Student
            </button>
            <router-link to="/students" class="btn btn-secondary">
              <i class="fas fa-times me-2"></i>Cancel
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'

const router = useRouter()
const route = useRoute()
const data = useDataStore()

const form = ref({
  name: '',
  rollNo: '',
  email: '',
  phone: '',
  class: '',
  status: 'active'
})

const student = ref(null)
const classes = computed(() => data.classes.value)

onMounted(() => {
  const id = parseInt(route.params.id)
  student.value = data.students.value.find(s => s.id === id)
  if (student.value) {
    form.value = { ...student.value }
  }
})

const updateStudent = () => {
  const id = parseInt(route.params.id)
  data.updateStudent(id, form.value)
  router.push('/students')
}
</script>

<style scoped>
.page-title {
  color: #003366;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.form-label {
  color: #003366;
  font-weight: 600;
}

.form-control:focus,
.form-select:focus {
  border-color: #0099CC;
  box-shadow: 0 0 0 0.2rem rgba(0, 153, 204, 0.25);
}

.btn-primary {
  background-color: #003366;
  border-color: #003366;
}

.btn-primary:hover {
  background-color: #002244;
  border-color: #002244;
}
</style>
