<template>
  <div>
    <h1 class="page-title">Mark Entry</h1>
    <div class="card shadow-sm" style="border: none;">
      <div class="card-header" style="background: #003366; color: white;">Enter Marks for Students</div>
      <div class="card-body">
        <div class="mb-3">
          <label class="form-label">Select Class</label>
          <select v-model="selectedClass" class="form-select">
            <option value="">Select Class</option>
            <option v-for="cls in classes" :key="cls.id" :value="cls.name">{{ cls.name }}</option>
          </select>
        </div>

        <div v-if="classStudents.length > 0" class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Marks (out of 100)</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="student in classStudents" :key="student.id">
                <td>{{ student.rollNo }}</td>
                <td>{{ student.name }}</td>
                <td>
                  <input type="number" class="form-control form-control-sm" min="0" max="100" placeholder="Enter marks">
                </td>
                <td><span class="badge bg-secondary">-</span></td>
              </tr>
            </tbody>
          </table>
          <button type="button" class="btn btn-primary">Submit Marks</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()

const selectedClass = ref('')

const classes = computed(() => data.classes.value)
const classStudents = computed(() => {
  if (!selectedClass.value) return []
  return data.students.value.filter(s => s.class === selectedClass.value)
})
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
</style>
