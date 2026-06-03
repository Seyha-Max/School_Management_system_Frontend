<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title">
        <i class="fas fa-users"></i>
        Students Management
      </h1>
      <router-link to="/students/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Student
      </router-link>
    </div>

    <div class="card shadow-sm mb-4" style="border: none; border-radius: 8px;">
      <div class="card-body">
        <div class="row mb-3">
          <div class="col-md-6">
            <input 
              v-model="searchQuery" 
              type="text" 
              class="form-control" 
              placeholder="Search by name or email..."
            >
          </div>
          <div class="col-md-6">
            <select v-model="filterClass" class="form-select">
              <option value="">All Classes</option>
              <option v-for="cls in classes" :key="cls.id" :value="cls.name">
                {{ cls.name }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Email</th>
            <th>Class</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filteredStudents.length === 0">
            <td colspan="7" class="text-center py-4 text-muted">
              <i class="fas fa-inbox" style="font-size: 2rem;"></i>
              <p class="mt-2">No students found</p>
            </td>
          </tr>
          <tr v-for="student in filteredStudents" :key="student.id">
            <td>{{ student.avatar }} {{ student.name }}</td>
            <td>{{ student.rollNo }}</td>
            <td>{{ student.email }}</td>
            <td>{{ student.class }}</td>
            <td>{{ student.phone }}</td>
            <td>
              <span :class="['badge', student.status === 'active' ? 'bg-success' : 'bg-danger']">
                {{ student.status }}
              </span>
            </td>
            <td>
              <router-link :to="`/students/edit/${student.id}`" class="btn btn-sm btn-warning me-1">
                <i class="fas fa-edit"></i>
              </router-link>
              <button class="btn btn-sm btn-danger" @click="deleteStudent(student.id)">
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
import { ref, computed } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()
const searchQuery = ref('')
const filterClass = ref('')

const students = computed(() => data.students.value)
const classes = computed(() => data.classes.value)

const filteredStudents = computed(() => {
  return students.value.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesClass = !filterClass.value || student.class === filterClass.value
    return matchesSearch && matchesClass
  })
})

const deleteStudent = (id) => {
  if (confirm('Are you sure you want to delete this student?')) {
    data.deleteStudent(id)
  }
}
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
  overflow: hidden;
}

.table thead {
  background: #003366;
  color: white;
}

.table tbody tr:hover {
  background-color: #F8F9FA;
}

.badge {
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}
</style>
