<template>
  <div>
    <h1 class="page-title"><i class="fas fa-chart-bar"></i> Fee Report</h1>
    
    <div class="row mb-4">
      <div class="col-md-4">
        <div class="card shadow-sm" style="border: none;">
          <div class="card-body text-center">
            <h5 class="text-muted">Total Collection</h5>
            <h3 class="text-success">₹{{ getTotalPaid() }}</h3>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card shadow-sm" style="border: none;">
          <div class="card-body text-center">
            <h5 class="text-muted">Pending Fees</h5>
            <h3 class="text-danger">{{ getPendingCount() }}</h3>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card shadow-sm" style="border: none;">
          <div class="card-body text-center">
            <h5 class="text-muted">Collection Rate</h5>
            <h3 class="text-primary">{{ getCollectionRate() }}%</h3>
          </div>
        </div>
      </div>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Student</th>
            <th>Fee Type</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="fee in data.fees.value" :key="fee.id">
            <td>{{ fee.student }}</td>
            <td>{{ fee.feeType }}</td>
            <td>₹{{ fee.amount }}</td>
            <td><span :class="['badge', fee.status === 'paid' ? 'bg-success' : 'bg-warning']">{{ fee.status }}</span></td>
            <td>{{ fee.dueDate }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()

const getTotalPaid = () => {
  return data.fees.value.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0).toLocaleString()
}

const getPendingCount = () => {
  return data.fees.value.filter(f => f.status === 'pending').length
}

const getCollectionRate = () => {
  const total = data.fees.value.length
  const paid = data.fees.value.filter(f => f.status === 'paid').length
  return total > 0 ? Math.round((paid / total) * 100) : 0
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
.table tbody tr:hover { background-color: #F8F9FA; }
</style>
