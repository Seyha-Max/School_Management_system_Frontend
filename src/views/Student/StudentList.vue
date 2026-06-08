<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title">
        <i class="fas fa-users"></i>
        Students Management
      </h1>

      <router-link to="/students/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>
        Add Student
      </router-link>
    </div>

    <div class="card shadow-sm mb-4" style="border: none;">
      <div class="card-body">
        <input
          v-model="searchQuery"
          type="text"
          class="form-control"
          placeholder="Search by name, phone, parent, class, or section"
        >
      </div>
    </div>

    <div v-if="loading" class="alert alert-info">Loading students...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>Phone</th>
            <th>Class</th>
            <th>Section</th>
            <th>Parent</th>
            <th>Parent Phone</th>
            <th>Profile</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="filteredStudents.length === 0 && !loading">
            <td colspan="12" class="text-center py-4 text-muted">
              No students found
            </td>
          </tr>

          <tr v-for="student in filteredStudents" :key="student.id">
            <td>{{ student.id }}</td>
            <td>{{ student.user_id }}</td>
            <td>
              <strong>{{ data.studentName(student) }}</strong>
              <div class="text-muted small">{{ student.address }}</div>
            </td>
            <td>{{ student.gender }}</td>
            <td>{{ student.dob }}</td>
            <td>{{ student.phone }}</td>
            <td>{{ data.className(student.class_id) }}</td>
            <td>{{ data.sectionName(student.section_id) }}</td>
            <td>{{ student.parent_name }}</td>
            <td>{{ student.parent_phone }}</td>
            <td>
              <img
                v-if="student.profile_image"
                :src="assetUrl(student.profile_image)"
                width="48"
                height="48"
                class="profile-image"
                alt="Student profile"
              >
              <span v-else class="text-muted">No image</span>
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
import { computed, onMounted, ref } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage, assetUrl } from '../../services/api.js'

const data = useDataStore()

const loading = ref(false)
const error = ref('')
const searchQuery = ref('')

const students = computed(() => data.students.value)

const loadStudents = async () => {
  loading.value = true
  error.value = ''

  try {
    await Promise.all([
      data.fetchStudents(),
      data.fetchClasses(),
      data.fetchSections()
    ])
  } catch (loadError) {
    error.value = apiErrorMessage(loadError, 'Unable to load students.')
  } finally {
    loading.value = false
  }
}

const filteredStudents = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return students.value

  return students.value.filter((student) => {
    const values = [
      data.studentName(student),
      student.phone,
      student.parent_name,
      student.parent_phone,
      data.className(student.class_id),
      data.sectionName(student.section_id)
    ]

    return values.some((value) =>
      String(value || '').toLowerCase().includes(query)
    )
  })
})

const deleteStudent = async (id) => {
  if (!confirm('Delete this student?')) return

  error.value = ''

  try {
    await data.deleteStudent(id)
  } catch (deleteError) {
    error.value = apiErrorMessage(deleteError, 'Unable to delete student.')
  }
}

onMounted(loadStudents)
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
}

.table thead {
  background: #003366;
  color: white;
}

.profile-image {
  object-fit: cover;
  border-radius: 50%;
}
</style>
