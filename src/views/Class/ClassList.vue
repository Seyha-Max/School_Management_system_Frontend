<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title">
        <i class="fas fa-building"></i>
        Classes Management
      </h1>

      <router-link
        to="/classes/add"
        class="btn btn-primary"
      >
        <i class="fas fa-plus me-2"></i>
        Add Class
      </router-link>
    </div>

    <div class="table-responsive">

      <div
        v-if="loading"
        class="alert alert-info"
      >
        Loading classes...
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
            <th>Class Name</th>
            <th>Created At</th>
            <th>Updated At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          <tr
            v-if="classes.length === 0 && !loading"
          >
            <td
              colspan="5"
              class="text-center py-4 text-muted"
            >
              No classes found
            </td>
          </tr>

          <tr
            v-for="cls in classes"
            :key="cls.id"
          >
            <td>{{ cls.id }}</td>

            <td>
              <strong>
                {{ cls.class_name }}
              </strong>
            </td>

            <td>
              {{ cls.created_at }}
            </td>

            <td>
              {{ cls.updated_at }}
            </td>

            <td>
              <router-link
                :to="`/classes/edit/${cls.id}`"
                class="btn btn-sm btn-warning me-1"
              >
                <i class="fas fa-edit"></i>
              </router-link>

              <button
                class="btn btn-sm btn-danger"
                @click="deleteClass(cls.id)"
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

const classes = ref([])
const loading = ref(false)
const error = ref('')

const fetchClasses = async () => {

  loading.value = true
  error.value = ''

  try {

    const response = await axios.get(
      'http://127.0.0.1:8000/api/class'
    )

    classes.value =
      response.data?.data ??
      response.data

  } catch (err) {

    console.error(err)
    error.value = 'Unable to load classes.'

  } finally {

    loading.value = false

  }
}

const deleteClass = async (id) => {

  if (!confirm('Delete this class?'))
    return

  try {

    await axios.delete(
      `http://127.0.0.1:8000/api/class/${id}`
    )

    classes.value =
      classes.value.filter(
        cls => cls.id !== id
      )

  } catch (err) {

    console.error(err)
    error.value = 'Unable to delete class.'

  }
}

onMounted(() => {
  fetchClasses()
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