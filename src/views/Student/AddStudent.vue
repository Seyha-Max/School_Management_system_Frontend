<template>
  <div>
    <h1 class="page-title">
      <i class="fas fa-user-plus"></i>
      Add New Student
    </h1>

    <div class="card shadow-sm" style="border: none; border-radius: 8px; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">
        <i class="fas fa-form"></i> Student Information
      </div>
      <div class="card-body">
        <form @submit.prevent="addStudent">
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
              <i class="fas fa-save me-2"></i>Add Student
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'

const router = useRouter()
const data = useDataStore()

const form = ref({
  name: '',
  rollNo: '',
  email: '',
  phone: '',
  class: '',
  status: 'active',
  avatar: '👨‍🎓'
})

const classes = computed(() => data.classes.value)

const addStudent = () => {
  data.addStudent(form.value)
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
