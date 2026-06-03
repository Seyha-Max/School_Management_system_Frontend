<template>
  <div>
    <h1 class="page-title"><i class="fas fa-chart-bar"></i> School Reports</h1>
    
    <div class="row mb-4">
      <div class="col-md-3 mb-3">
        <div class="card shadow-sm text-center" style="border: none;">
          <div class="card-body">
            <h5 class="text-muted">Total Students</h5>
            <h3 class="text-primary">{{ data.getTotalStudents() }}</h3>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card shadow-sm text-center" style="border: none;">
          <div class="card-body">
            <h5 class="text-muted">Total Teachers</h5>
            <h3 class="text-primary">{{ data.getTotalTeachers() }}</h3>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card shadow-sm text-center" style="border: none;">
          <div class="card-body">
            <h5 class="text-muted">Total Classes</h5>
            <h3 class="text-primary">{{ data.getTotalClasses() }}</h3>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card shadow-sm text-center" style="border: none;">
          <div class="card-body">
            <h5 class="text-muted">Attendance Today</h5>
            <h3 class="text-success">{{ data.getTodayAttendance() }}</h3>
          </div>
        </div>
      </div>
    </div>

    <div class="row">
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none;">
          <div class="card-header" style="background: #003366; color: white;">
            Fee Collection Summary
          </div>
          <div class="card-body">
            <p>Total Collection: <strong>${{ data.getTotalFeeCollection().toLocaleString() }}</strong></p>
            <p>Pending Fees: <strong>${{ data.getPendingFees() }}</strong></p>
            <p class="text-muted">Last Updated: {{ new Date().toLocaleDateString() }}</p>
          </div>
        </div>
      </div>
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none;">
          <div class="card-header" style="background: #003366; color: white;">
            Student Status
          </div>
          <div class="card-body">
            <p>Active Students: <strong>{{ activeStudents }}</strong></p>
            <p>Inactive Students: <strong>{{ inactiveStudents }}</strong></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()

const activeStudents = computed(() => data.students.value.filter(s => s.status === 'active').length)
const inactiveStudents = computed(() => data.students.value.filter(s => s.status === 'inactive').length)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
.card { border-radius: 8px; }
.card-header { background: #003366; color: white; border: none; }
</style>
