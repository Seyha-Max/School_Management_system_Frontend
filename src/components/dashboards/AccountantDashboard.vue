<template>
  <div class="accountant-dashboard">
    <div class="row">
      <div class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-chart-line me-2"></i>Financial Dashboard
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-3 text-center">
                <div class="finance-card bg-success">
                  <h6>Total Collected</h6>
                  <p class="value">${{ data.getTotalFeeCollection().toLocaleString() }}</p>
                </div>
              </div>
              <div class="col-md-3 text-center">
                <div class="finance-card bg-danger">
                  <h6>Outstanding</h6>
                  <p class="value">${{ data.getTotalOutstandingFees().toLocaleString() }}</p>
                </div>
              </div>
              <div class="col-md-3 text-center">
                <div class="finance-card bg-warning">
                  <h6>Pending Fees</h6>
                  <p class="value">{{ getPendingFeeCount() }}</p>
                </div>
              </div>
              <div class="col-md-3 text-center">
                <div class="finance-card bg-info">
                  <h6>Monthly Income</h6>
                  <p class="value">${{ data.getMonthlyRevenue().toLocaleString() }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-clock me-2"></i>Recent Payments
          </div>
          <div class="card-body">
            <table class="table table-sm">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="payment in data.payments.value.slice(0, 5)" :key="payment.id">
                  <td>{{ payment.studentName }}</td>
                  <td>${{ payment.amount }}</td>
                  <td>{{ payment.date }}</td>
                  <td><span class="badge bg-success">{{ payment.status }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-exclamation-circle me-2"></i>Students with Pending Fees
          </div>
          <div class="card-body">
            <div v-for="fee in getDefaultPayers()" :key="fee.id" class="defaulter-item mb-2">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="mb-0">{{ fee.student }}</h6>
                  <small class="text-muted">{{ fee.feeType }}</small>
                </div>
                <div>
                  <strong>${{ fee.amount }}</strong>
                  <p class="text-danger mb-0">{{ fee.status }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const getPendingFeeCount = () => {
  return props.data.fees.value.filter(f => f.status === 'pending' || f.status === 'partial').length
}

const getDefaultPayers = () => {
  return props.data.fees.value
    .filter(f => f.status === 'pending' || f.status === 'partial')
    .slice(0, 5)
}
</script>

<style scoped>
.finance-card {
  padding: 25px;
  border-radius: 8px;
  color: white;
  margin-bottom: 10px;
}

.finance-card h6 {
  margin: 0 0 10px 0;
  font-size: 12px;
  text-transform: uppercase;
  font-weight: 600;
  opacity: 0.9;
}

.finance-card .value {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.bg-success {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
}

.bg-danger {
  background: linear-gradient(135deg, #dc3545 0%, #e74c3c 100%);
}

.bg-warning {
  background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
  color: #333;
}

.bg-info {
  background: linear-gradient(135deg, #17a2b8 0%, #00bcd4 100%);
}

.defaulter-item {
  padding: 15px;
  background: #fff3cd;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
}

.defaulter-item h6 {
  color: #333;
}
</style>
