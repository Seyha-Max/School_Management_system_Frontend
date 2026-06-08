<template>
  <div>
    <h1 class="page-title">Add New Subject</h1>
    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">
        Subject Information
      </div>
      <div class="card-body">
        <form @submit.prevent="addSubject">
          <div class="mb-3">
            <label class="form-label">Subject Name *</label>
            <input v-model="form.name" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Code *</label>
            <input v-model="form.code" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Teacher *</label>
            <select v-model="form.teacher_id" class="form-select" required>
              <option value="">Select Teacher</option>
              <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.id">
                {{ teacher.name || teacher.firstname || teacher.email }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Type *</label>
            <select v-model="form.type" class="form-select" required>
              <option value="main">Main</option>
              <option value="optional">Optional</option>
            </select>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">Add Subject</button>
            <router-link to="/subjects" class="btn btn-secondary">Cancel</router-link>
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
  code: '',
  teacher_id: '',
  classes: '',
  type: 'main'
})

const teachers = computed(() => data.teachers.value)

const addSubject = async () => {
  try {
    await data.addSubject(form.value)
    router.push('/subjects')
  } catch (err) {
    alert('Unable to add subject.')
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
