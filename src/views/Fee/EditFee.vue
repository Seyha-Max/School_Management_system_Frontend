<template>
  <div>
    <h1 class="page-title">Edit Fee</h1>
    <div class="card shadow-sm" style="border: none; max-width: 700px;">
      <div class="card-header" style="background: #003366; color: white;">Update Fee</div>
      <div class="card-body">
        <div v-if="error" class="alert alert-danger">{{ error }}</div>
        <form @submit.prevent="submitFee">
          <div class="mb-3">
            <label class="form-label">Student *</label>
            <select v-model="form.student_id" class="form-select" required>
              <option value="">Select student</option>
              <option v-for="s in students" :key="s.id" :value="s.id">{{ data.studentName(s) }} - {{ data.className(s.class_id) }}</option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label">Amount *</label>
            <input v-model.number="form.amount" type="number" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Description</label>
            <input v-model="form.description" type="text" class="form-control">
          </div>

          <div class="mb-3">
            <label class="form-label">Date</label>
            <input v-model="form.date" type="date" class="form-control">
          </div>

          <div class="mb-3">
            <label class="form-label">Status</label>
            <select v-model="form.status" class="form-select">
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </select>
          </div>

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">Save Changes</button>
            <router-link to="/fees" class="btn btn-secondary">Cancel</router-link>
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
import { apiErrorMessage } from '../../services/api.js'

const router = useRouter()
const route = useRoute()
const data = useDataStore()

const error = ref('')
const form = ref({
  student_id: '',
  amount: 0,
  description: '',
  date: '',
  status: 'pending'
})

const students = computed(() => data.students.value)

onMounted(async () => {
  await Promise.all([data.fetchStudents(), data.fetchFees()]).catch(() => {})

  const fee = data.fees.value.find(f => String(f.id) === String(route.params.id))
  if (fee) {
    form.value = {
      student_id: fee.student_id || fee.student || '',
      amount: fee.amount || fee.total || 0,
      description: fee.description || fee.title || '',
      date: fee.date || fee.dueDate || '',
      status: fee.status || 'pending'
    }
  }
})

const submitFee = async () => {
  error.value = ''
  try {
    await data.updateFee(route.params.id, form.value)
    await data.fetchFees()
    router.push('/fees')
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to update fee.')
  }
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
