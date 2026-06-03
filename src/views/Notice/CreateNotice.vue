<template>
  <div>
    <h1 class="page-title">Create Notice</h1>
    <div class="card shadow-sm" style="border: none; max-width: 700px;">
      <div class="card-header" style="background: #003366; color: white;">New Notice</div>
      <div class="card-body">
        <form @submit.prevent="createNotice">
          <div class="mb-3">
            <label class="form-label">Notice Title *</label>
            <input v-model="form.title" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Content *</label>
            <textarea v-model="form.content" class="form-control" rows="5" required></textarea>
          </div>
          <div class="mb-3">
            <label class="form-label">For Audience *</label>
            <select v-model="form.audience" class="form-select" required>
              <option value="All Students">All Students</option>
              <option value="Parents">Parents</option>
              <option value="Teachers">Teachers</option>
              <option value="All Users">All Users</option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Importance</label>
            <select v-model="form.importance" class="form-select">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High/Urgent</option>
            </select>
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary">Publish Notice</button>
            <router-link to="/notices" class="btn btn-secondary">Cancel</router-link>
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
  title: '',
  content: '',
  audience: 'All Users',
  importance: 'medium',
  date: new Date().toISOString().split('T')[0]
})

const createNotice = () => {
  data.addNotice(form.value)
  router.push('/notices')
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
