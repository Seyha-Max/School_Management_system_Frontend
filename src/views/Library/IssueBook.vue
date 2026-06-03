<template>
  <div>
    <h1 class="page-title">Issue Book</h1>
    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">Issue New Book</div>
      <div class="card-body">
        <form @submit.prevent="issueBook">
          <div class="mb-3">
            <label class="form-label">Select Student *</label>
            <select v-model="form.student" class="form-select" required>
              <option value="">Select Student</option>
              <option v-for="student in students" :key="student.id" :value="student.name">
                {{ student.name }} - {{ student.class }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Select Book *</label>
            <select v-model="form.book" class="form-select" required>
              <option value="">Select Book</option>
              <option v-for="book in availableBooks" :key="book.id" :value="book.title">
                {{ book.title }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Issue Date</label>
            <input v-model="form.issueDate" type="date" class="form-control">
          </div>
          <div class="mb-3">
            <label class="form-label">Due Date *</label>
            <input v-model="form.dueDate" type="date" class="form-control" required>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">Issue Book</button>
            <router-link to="/library" class="btn btn-secondary">Cancel</router-link>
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
  student: '',
  book: '',
  issueDate: new Date().toISOString().split('T')[0],
  dueDate: ''
})

const students = computed(() => data.students.value)
const availableBooks = computed(() => data.books.value.filter(b => b.availableCount > 0))

const issueBook = () => {
  alert('Book issued successfully')
  router.push('/library')
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
