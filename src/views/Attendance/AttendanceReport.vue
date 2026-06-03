<template>
  <div>
    <h1 class="page-title"><i class="fas fa-chart-line"></i> Attendance Report</h1>
    
    <div class="card shadow-sm" style="border: none; margin-bottom: 2rem;">
      <div class="card-body">
        <div class="row mb-3">
          <div class="col-md-6">
            <label class="form-label">Student/Class</label>
            <select class="form-select">
              <option value="">Select Student or Class</option>
              <option v-for="student in data.students.value" :key="student.id" :value="student.id">
                {{ student.name }} - {{ student.class }}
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
            <th>Student</th>
            <th>Total Days</th>
            <th>Present</th>
            <th>Absent</th>
            <th>Percentage</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in data.students.value" :key="student.id">
            <td>{{ student.avatar }} {{ student.name }}</td>
            <td>90</td>
            <td>82</td>
            <td>8</td>
            <td><span class="badge bg-success">91%</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
.form-label { color: #003366; font-weight: 600; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
.table tbody tr:hover { background-color: #F8F9FA; }
</style>
