<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title">
        <i class="fas fa-book"></i>
        Subjects Management
      </h1>
      <router-link to="/subjects/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Subject
      </router-link>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Subject Name</th>
            <th>Code</th>
            <th>Teacher</th>
            <th>Classes</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="subject in subjects" :key="subject.id">
            <td><strong>{{ subject.name }}</strong></td>
            <td>{{ subject.code }}</td>
            <td>{{ subject.teacher }}</td>
            <td>{{ subject.classes }}</td>
            <td>
              <span :class="['badge', subject.type === 'main' ? 'bg-primary' : 'bg-secondary']">
                {{ subject.type }}
              </span>
            </td>
            <td>
              <router-link :to="`/subjects/edit/${subject.id}`" class="btn btn-sm btn-warning me-1">
                <i class="fas fa-edit"></i>
              </router-link>
              <button class="btn btn-sm btn-danger" @click="deleteSubject(subject.id)">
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
import { computed } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()

const subjects = computed(() => data.subjects.value)

const deleteSubject = (id) => {
  if (confirm('Are you sure?')) {
    data.deleteSubject(id)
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
}

.table thead {
  background: #003366;
  color: white;
}

.table tbody tr:hover {
  background-color: #F8F9FA;
}
</style>
