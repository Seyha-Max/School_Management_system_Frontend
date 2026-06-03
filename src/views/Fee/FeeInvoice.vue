<template>
  <div>
    <h1 class="page-title">Fee Invoice</h1>
    <div class="card shadow-sm" style="border: none; max-width: 800px;">
      <div class="card-header" style="background: #003366; color: white;">
        <div class="d-flex justify-content-between">
          <span>Invoice</span>
          <button class="btn btn-sm btn-light" @click="window.print()">
            <i class="fas fa-print"></i> Print
          </button>
        </div>
      </div>
      <div class="card-body">
        <h5>School Name</h5>
        <p class="text-muted">Address, City, State</p>
        
        <div class="row mt-4 mb-4">
          <div class="col-md-6">
            <h6>Bill To:</h6>
            <p>Student Name<br>Class X-A<br>Contact: 9876543210</p>
          </div>
          <div class="col-md-6 text-end">
            <p><strong>Invoice ID:</strong> INV-001<br><strong>Date:</strong> {{ new Date().toLocaleDateString() }}</p>
          </div>
        </div>

        <table class="table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tuition Fee</td>
              <td>₹5000</td>
            </tr>
            <tr class="fw-bold">
              <td>Total</td>
              <td>₹5000</td>
            </tr>
          </tbody>
        </table>

        <p class="text-muted mt-4">Due Date: 2024-01-31</p>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
</style>
