<template>
  <div>
    <h1 class="page-title"><i class="fas fa-money-bill"></i> Fee Management</h1>
    
    <div class="card shadow-sm mb-4" style="border: none;">
      <div class="card-body">
        <div class="row mb-3">
          <div class="col-md-6">
            <input v-model="searchQuery" type="text" class="form-control" placeholder="Search student...">
          </div>
          <div class="col-md-6">
            <select v-model="filterStatus" class="form-select">
              <option value="">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="partial">Partial</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Fee Type</th>
            <th>Amount</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="fee in filteredFees" :key="fee.id">
            <td>{{ fee.student }}</td>
            <td>{{ fee.feeType }}</td>
            <td>₹{{ fee.amount }}</td>
            <td>{{ fee.dueDate }}</td>
            <td>
              <span :class="['badge', {'bg-success': fee.status === 'paid', 'bg-warning': fee.status === 'pending', 'bg-info': fee.status === 'partial'}]">
                {{ fee.status }}
              </span>
            </td>
            <td>
              <button class="btn btn-sm btn-primary" @click="generateInvoice(fee.id)">Invoice</button>
              <button class="btn btn-sm btn-success" @click="generateReceipt(fee.id)" v-if="fee.status === 'paid'">Receipt</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()
const searchQuery = ref('')
const filterStatus = ref('')

const filteredFees = computed(() => {
  return data.fees.value.filter(fee => {
    const matchesSearch = fee.student.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = !filterStatus.value || fee.status === filterStatus.value
    return matchesSearch && matchesStatus
  })
})

const generateInvoice = (id) => {
  alert('Invoice generated for fee ID: ' + id)
}

const generateReceipt = (id) => {
  alert('Receipt generated for fee ID: ' + id)
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
.table tbody tr:hover { background-color: #F8F9FA; }
</style>
