<template>
  <div v-if="classData">
    <h1 class="page-title">
      <i class="fas fa-edit"></i>
      Edit Class
    </h1>

    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">
        Class Information
      </div>
      <div class="card-body">
        <form @submit.prevent="updateClass">
          <div class="mb-3">
            <label class="form-label">Class Name *</label>
            <input v-model="form.name" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Section *</label>
            <input v-model="form.section" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Class Teacher *</label>
            <select v-model="form.teacher_id" class="form-select" required>
              <option value="">Select Teacher</option>
              <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.id">
                {{ teacher.name || teacher.firstname || teacher.email }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Total Strength *</label>
            <input v-model.number="form.totalStrength" type="number" class="form-control" required>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-save me-2"></i>Update Class
            </button>
            <router-link to="/classes" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'

const router = useRouter()
const route = useRoute()
const data = useDataStore()

const form = ref({
  name: '',
  section: '',
  teacher_id: '',
  totalStrength: 40
})

const teachers = computed(() => data.teachers.value)

const classData = ref(null)

onMounted(async () => {
  const id = parseInt(route.params.id)

  if (!data.teachers.value.length) {
    try {
      await data.fetchTeachers()
    } catch (err) {
      // ignore
    }
  }

  classData.value = data.classes.value.find((c) => c.id === id)
  if (classData.value) {
    form.value = { ...classData.value }
  }
})

const updateClass = async () => {
  const id = parseInt(route.params.id)
  try {
    await data.updateClass(id, form.value)
    router.push('/classes')
  } catch (err) {
    alert('Unable to update class.')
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
