<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title">
        <i class="fas fa-building"></i>
        Classes & Sections
      </h1>
      <router-link to="/classes/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Class
      </router-link>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Class Name</th>
            <th>Section</th>
            <th>Class Teacher</th>
            <th>Students</th>
            <th>Total Strength</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="cls in classes" :key="cls.id">
            <td><strong>{{ cls.name }}</strong></td>
            <td>{{ cls.section }}</td>
            <td>{{ cls.classTeacher }}</td>
            <td>{{ cls.studentCount }}</td>
            <td>{{ cls.totalStrength }}</td>
            <td>
              <span :class="['badge', cls.status === 'active' ? 'bg-success' : 'bg-danger']">
                {{ cls.status }}
              </span>
            </td>
            <td>
              <router-link :to="`/classes/edit/${cls.id}`" class="btn btn-sm btn-warning me-1">
                <i class="fas fa-edit"></i>
              </router-link>
              <button class="btn btn-sm btn-danger" @click="deleteClass(cls.id)">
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

const classes = computed(() => data.classes.value)

const deleteClass = (id) => {
  if (confirm('Are you sure you want to delete this class?')) {
    data.deleteClass(id)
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
