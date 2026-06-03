<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-file-alt"></i> Exams</h1>
      <router-link to="/exams/add" class="btn btn-primary" v-if="$route.path === '/exams' && userRole === 'admin'">
        <i class="fas fa-plus me-2"></i>Create Exam
      </router-link>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Exam Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Classes</th>
            <th>Total Marks</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="exam in data.exams.value" :key="exam.id">
            <td><strong>{{ exam.name }}</strong></td>
            <td>{{ exam.startDate }}</td>
            <td>{{ exam.endDate }}</td>
            <td>{{ exam.classes }}</td>
            <td>{{ exam.totalMarks }}</td>
            <td><span class="badge bg-info">{{ exam.status }}</span></td>
            <td>
              <router-link :to="`/exams/marks/${exam.id}`" class="btn btn-sm btn-primary me-1" v-if="userRole === 'teacher' || userRole === 'admin'">
                <i class="fas fa-edit"></i>
              </router-link>
              <router-link :to="`/exams/results/${exam.id}`" class="btn btn-sm btn-success">
                <i class="fas fa-eye"></i>
              </router-link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '../../stores/authStore.js'
import { useDataStore } from '../../stores/dataStore.js'

const auth = useAuth()
const data = useDataStore()

const userRole = computed(() => auth.userRole.value)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: 1rem; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
.table tbody tr:hover { background-color: #F8F9FA; }
</style>
