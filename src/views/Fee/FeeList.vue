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
        <div class="d-flex justify-content-end">
          <router-link to="/fees/add" class="btn btn-primary">Create Fee</router-link>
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
            <td>{{ fee._studentName }}</td>
            <td>{{ fee.feeType }}</td>
            <td>₹{{ fee.amount }}</td>
            <td>{{ fee.dueDate }}</td>
            <td>
              <span :class="['badge', {'bg-success': fee.status === 'paid', 'bg-warning': fee.status === 'pending', 'bg-info': fee.status === 'partial'}]">
                {{ fee.status }}
              </span>
            </td>
            <td>
              <router-link :to="`/fees/invoice/${fee.id}`" class="btn btn-sm btn-primary me-1">Invoice</router-link>
              <router-link :to="`/fees/edit/${fee.id}`" class="btn btn-sm btn-warning me-1">Edit</router-link>
              <button class="btn btn-sm btn-success" @click="generateReceipt(fee.id)" v-if="fee.status === 'paid'">Receipt</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()
const searchQuery = ref('')
const filterStatus = ref('')

onMounted(async () => {
  await data.fetchFees().catch(() => {})
  await data.fetchStudents().catch(() => {})
})

const filteredFees = computed(() => {
  return data.fees.value
    .map((fee) => ({
      ...fee,
      _studentName:
        data.findStudent(fee.student_id)?.name || fee.student || fee.student_name || ''
    }))
    .filter((fee) => {
      const matchesSearch = String(fee._studentName || '')
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase())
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
