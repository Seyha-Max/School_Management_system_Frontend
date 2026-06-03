<template>
  <div>
    <h1 class="page-title">Create Exam</h1>
    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">Exam Details</div>
      <div class="card-body">
        <form @submit.prevent="addExam">
          <div class="mb-3">
            <label class="form-label">Exam Name *</label>
            <input v-model="form.name" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Start Date *</label>
            <input v-model="form.startDate" type="date" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">End Date *</label>
            <input v-model="form.endDate" type="date" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Total Marks *</label>
            <input v-model.number="form.totalMarks" type="number" class="form-control" required>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">Create Exam</button>
            <router-link to="/exams" class="btn btn-secondary">Cancel</router-link>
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

const router = useRouter()
const data = useDataStore()

const form = ref({
  name: '',
  startDate: '',
  endDate: '',
  classes: 'All Classes',
  totalMarks: 100,
  status: 'scheduled'
})

const addExam = () => {
  data.addExam(form.value)
  router.push('/exams')
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
