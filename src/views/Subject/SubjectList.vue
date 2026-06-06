<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title">
        <i class="fas fa-book"></i>
        Subjects Management
      </h1>

      <router-link
        to="/subjects/add"
        class="btn btn-primary"
      >
        <i class="fas fa-plus me-2"></i>
        Add Subject
      </router-link>
    </div>

    <div class="table-responsive">

      <div
        v-if="loading"
        class="alert alert-info"
      >
        Loading subjects...
      </div>

      <div
        v-if="error"
        class="alert alert-danger"
      >
        {{ error }}
      </div>

      <table class="table table-hover">

        <thead>
          <tr>
            <th>ID</th>
            <th>Subject Name</th>
            <th>Created At</th>
            <th>Updated At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          <tr
            v-if="subjects.length === 0 && !loading"
          >
            <td
              colspan="5"
              class="text-center py-4 text-muted"
            >
              No subjects found
            </td>
          </tr>

          <tr
            v-for="subject in subjects"
            :key="subject.id"
          >
            <td>{{ subject.id }}</td>

            <td>
              <strong>
                {{ subject.subject_name }}
              </strong>
            </td>

            <td>
              {{ subject.created_at }}
            </td>

            <td>
              {{ subject.updated_at }}
            </td>

            <td>
              <router-link
                :to="`/subjects/edit/${subject.id}`"
                class="btn btn-sm btn-warning me-1"
              >
                <i class="fas fa-edit"></i>
              </router-link>

              <button
                class="btn btn-sm btn-danger"
                @click="deleteSubject(subject.id)"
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
import { ref, onMounted } from 'vue'
import axios from 'axios'

const subjects = ref([])
const loading = ref(false)
const error = ref('')

const fetchSubjects = async () => {

  loading.value = true
  error.value = ''

  try {

    const response = await axios.get(
      'http://127.0.0.1:8000/api/subject'
    )

    subjects.value =
      response.data?.data ??
      response.data

  } catch (err) {

    console.error(err)
    error.value = 'Unable to load subjects.'

  } finally {

    loading.value = false

  }
}

const deleteSubject = async (id) => {

  if (!confirm('Delete this subject?'))
    return

  try {

    await axios.delete(
      `http://127.0.0.1:8000/api/subject/${id}`
    )

    subjects.value =
      subjects.value.filter(
        subject => subject.id !== id
      )

  } catch (err) {

    console.error(err)
    error.value = 'Unable to delete subject.'
  }
}

onMounted(() => {
  fetchSubjects()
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