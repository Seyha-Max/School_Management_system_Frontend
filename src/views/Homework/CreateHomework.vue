<template>
  <div>
    <h1 class="page-title">Assign Homework</h1>
    <div class="card shadow-sm" style="border: none; max-width: 700px;">
      <div class="card-header" style="background: #003366; color: white;">New Homework</div>
      <div class="card-body">
        <form @submit.prevent="createHomework">
          <div class="mb-3">
            <label class="form-label">Title *</label>
            <input v-model="form.title" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Subject *</label>
            <select v-model="form.subject" class="form-select" required>
              <option value="">Select Subject</option>
              <option v-for="subject in subjects" :key="subject.id" :value="subject.name">
                {{ subject.name }}
              </option>
            </select>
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
            <label class="form-label">Due Date *</label>
            <input v-model="form.dueDate" type="date" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Description *</label>
            <textarea v-model="form.description" class="form-control" rows="4" required></textarea>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">Assign Homework</button>
            <router-link to="/homework" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../../stores/authStore.js'
import { useDataStore } from '../../stores/dataStore.js'

const router = useRouter()
const auth = useAuth()
const data = useDataStore()

const form = ref({
  title: '',
  subject: '',
  class: '',
  dueDate: '',
  description: '',
  assignedBy: auth.user.value?.name || 'Teacher'
})

const subjects = computed(() => data.subjects.value)
const classes = computed(() => data.classes.value)

const createHomework = () => {
  data.addHomework(form.value)
  router.push('/homework')
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
