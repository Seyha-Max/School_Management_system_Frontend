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

    <div class="card shadow-sm mb-4" style="border:none;">
      <div class="card-body">
        <input
          v-model="searchQuery"
          type="text"
          class="form-control"
          placeholder="Search student..."
        />
      </div>
    </div>

    <div class="table-responsive">

      <div v-if="loading" class="alert alert-info">
        Loading students...
      </div>

      <div v-if="error" class="alert alert-danger">
        {{ error }}
      </div>

      <table class="table table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Firstname</th>
            <th>Lastname</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Class</th>
            <th>Section</th>
            <th>Parent Name</th>
            <th>Parent Phone</th>
            <th>Profile</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          <tr v-if="filteredStudents.length === 0">
            <td colspan="14" class="text-center py-4 text-muted">
              No students found
            </td>
          </tr>

          <tr
            v-for="student in filteredStudents"
            :key="student.id"
          >
            <td>{{ student.id }}</td>

            <td>{{ student.user_id }}</td>

            <td>{{ student.firstname }}</td>

            <td>{{ student.lastname }}</td>

            <td>{{ student.gender }}</td>

            <td>{{ student.dob }}</td>

            <td>{{ student.phone }}</td>

            <td>{{ student.address }}</td>

            <td>
              {{ student.class?.name ?? student.class_id }}
            </td>

            <td>
              {{ student.section?.name ?? student.section_id }}
            </td>

            <td>{{ student.parent_name }}</td>

            <td>{{ student.parent_phone }}</td>

            <td>
              <img
                v-if="student.profile_image"
                :src="student.profile_image"
                width="50"
                height="50"
                style="object-fit:cover;border-radius:50%;"
              />

              <span v-else>No Image</span>
            </td>

            <td>
              <router-link
                :to="`/students/edit/${student.id}`"
                class="btn btn-sm btn-warning me-1"
              >
                <i class="fas fa-edit"></i>
              </router-link>

              <button
                class="btn btn-sm btn-danger"
                @click="deleteStudent(student.id)"
              >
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

const students = ref([])
const loading = ref(false)
const error = ref('')
const searchQuery = ref('')

const fetchStudents = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await axios.get(
      'http://127.0.0.1:8000/api/student'
    )

    students.value =
      response.data?.data ??
      response.data
  } catch (err) {
    console.error(err)
    error.value = 'Unable to load students.'
  } finally {
    loading.value = false
  }
}

const filteredStudents = computed(() => {

  const query =
    searchQuery.value.toLowerCase()

  return students.value.filter(student => {

    const fullname =
      `${student.firstname} ${student.lastname}`

    return (
      fullname.toLowerCase().includes(query) ||
      student.phone?.toLowerCase().includes(query) ||
      student.parent_name?.toLowerCase().includes(query)
    )
  })
})

const deleteStudent = async (id) => {

  if (!confirm('Delete this student?'))
    return

  try {

    await axios.delete(
      `http://127.0.0.1:8000/api/student/${id}`
    )

    students.value =
      students.value.filter(
        student => student.id !== id
      )

  } catch (err) {
    console.error(err)
    error.value = 'Unable to delete student.'
  }
}

onMounted(() => {
  fetchStudents()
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
}

.table thead {
  background: #003366;
  color: white;
}

.table tbody tr:hover {
  background-color: #f8f9fa;
}
</style>