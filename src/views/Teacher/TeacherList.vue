<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title">
        <i class="fas fa-chalkboard-user"></i>
        Teachers Management
      </h1>
      <router-link to="/teachers/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Teacher
      </router-link>
    </div>

    <div class="card shadow-sm mb-4" style="border: none;">
      <div class="card-body">
        <input 
          v-model="searchQuery" 
          type="text" 
          class="form-control" 
          placeholder="Search by name or subject..."
        >
      </div>
    </div>

    <div class="table-responsive">
       <div v-if="loading" class="alert alert-info">Loading teachers...</div>
      <div v-if="error" class="alert alert-danger">{{ error }}</div>
      <table class="table table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>user_id</th>
            <th>Firstname</th>
            <th>Lastname</th>
            <th>Gender</th>
            <th>dob</th>
            <th>phone</th>
            <th>address</th>
            <th>hire_date</th>
            <th>salary</th>
            <th>status</th>
            <th>actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filteredTeachers.length === 0">
            <td colspan="12" class="text-center py-4 text-muted">No teachers found</td>
          </tr>
          <tr v-for="teacher in filteredTeachers" :key="teacher.id">
            <td>{{ teacher.id }}</td>
            <td>{{ teacher.user_id ?? '' }}</td>
            <td>{{ teacher.firstname ?? teacher.name ?? '' }}</td>
            <td>{{ teacher.lastname ?? '' }}</td>
            <td>{{ teacher.gender ?? '' }}</td>
            <td>{{ teacher.dob ?? '' }}</td>
            <td>{{ teacher.phone ?? '' }}</td>
            <td>{{ teacher.address ?? '' }}</td>
            <td>{{ teacher.hire_date ?? teacher.joinDate ?? '' }}</td>
            <td>{{ teacher.salary ?? '' }}</td>
            <td>
              <span :class="['badge', teacher.status === 'active' ? 'bg-success' : 'bg-danger']">
                {{ teacher.status ?? 'unknown' }}
              </span>
            </td>
            <td>
              <router-link :to="`/teachers/edit/${teacher.id}`" class="btn btn-sm btn-warning me-1">
                <i class="fas fa-edit"></i>
              </router-link>
              <button class="btn btn-sm btn-danger" @click="deleteTeacher(teacher.id)">
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const searchQuery = ref('')
const teachers = ref([])
const loading = ref(false)
const error = ref('')

const filteredTeachers = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return teachers.value

  return teachers.value.filter((teacher) => {
    const name = String(teacher.name ?? teacher.firstname ?? '')
    const subject = String(teacher.subject ?? '')

    return (
      name.toLowerCase().includes(query) ||
      subject.toLowerCase().includes(query)
    )
  })
})

const fetchTeachers = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await axios.get('http://127.0.0.1:8000/api/teachers')
    const teachersData = response.data?.data ?? response.data
    teachers.value = Array.isArray(teachersData) ? teachersData : (teachersData ? [teachersData] : [])
  } catch (fetchError) {
    console.error('Error fetching teachers:', fetchError)
    error.value = 'Unable to load teachers.'
  } finally {
    loading.value = false
  }
}

const deleteTeacher = async (id) => {
  if (confirm('Are you sure you want to delete this teacher?')) {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/teachers/${id}`)
      teachers.value = teachers.value.filter((teacher) => teacher.id !== id)
    } catch (deleteError) {
      console.error('Delete failed:', deleteError)
      error.value = 'Unable to delete teacher.'
    }
  }
}

onMounted(() => {
  fetchTeachers()
})
</script>

<style scoped>
.page-title {
  color: #003366;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.table {
  background: white;
  border-radius: 8px;
}

.table thead {
  background: #003366;
  color: white;
}

.table tbody tr:hover {
  background-color: #F8F9FA;
}
</style>
