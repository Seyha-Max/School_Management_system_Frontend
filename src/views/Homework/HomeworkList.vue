<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-tasks"></i> Homework</h1>
      <router-link to="/homework/create" class="btn btn-primary" v-if="canCreateHomework">
        <i class="fas fa-plus me-2"></i>Assign Homework
      </router-link>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Class</th>
            <th>Due Date</th>
            <th>Assigned By</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="hw in homework" :key="hw.id">
            <td><strong>{{ hw.title }}</strong></td>
            <td>{{ hw.subject }}</td>
            <td>{{ hw.class }}</td>
            <td>{{ hw.dueDate }}</td>
            <td>{{ hw.assignedBy }}</td>
            <td>
              <button class="btn btn-sm btn-primary" v-if="userRole === 'student'">
                <i class="fas fa-upload"></i> Submit
              </button>
              <button class="btn btn-sm btn-success" v-if="userRole === 'teacher'">
                <i class="fas fa-check"></i> Check
              </button>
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

const homework = computed(() => data.homework.value)
const userRole = computed(() => auth.userRole.value)
const canCreateHomework = computed(() => ['admin', 'teacher'].includes(userRole.value))
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: 1rem; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
.table tbody tr:hover { background-color: #F8F9FA; }
</style>
