<template>
  <div class="admin-dashboard">
    <div class="row">
      <div class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-chart-bar me-2"></i>Financial Overview
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-3 mb-3">
                <div class="metric-box">
                  <h6>Total Revenue</h6>
                  <p class="metric-value">${{ data.getTotalFeeCollection().toLocaleString() }}</p>
                  <small class="text-success"><i class="fas fa-arrow-up"></i> +12% from last month</small>
                </div>
              </div>
              <div class="col-md-3 mb-3">
                <div class="metric-box">
                  <h6>Outstanding Fees</h6>
                  <p class="metric-value">${{ data.getTotalOutstandingFees().toLocaleString() }}</p>
                  <small class="text-danger">{{ getDefaultPayersCount() }} students</small>
                </div>
              </div>
              <div class="col-md-3 mb-3">
                <div class="metric-box">
                  <h6>Collection Rate</h6>
                  <p class="metric-value">{{ data.getFeeCollectionRate() }}%</p>
                  <small class="text-info">Target: 95%</small>
                </div>
              </div>
              <div class="col-md-3 mb-3">
                <div class="metric-box">
                  <h6>Monthly Income</h6>
                  <p class="metric-value">${{ data.getMonthlyRevenue().toLocaleString() }}</p>
                  <small class="text-success"><i class="fas fa-arrow-up"></i> This month</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-graduation-cap me-2"></i>Student Performance
          </div>
          <div class="card-body">
            <div class="performance-stat">
              <div class="stat-label">Pass Rate</div>
              <div class="progress" style="height: 25px;">
                <div class="progress-bar bg-success" :style="{ width: getPassRate() + '%' }">
                  {{ getPassRate() }}%
                </div>
              </div>
            </div>
            <div class="performance-stat mt-3">
              <div class="stat-label">Attendance Rate</div>
              <div class="progress" style="height: 25px;">
                <div class="progress-bar bg-info" :style="{ width: data.getAverageAttendance() + '%' }">
                  {{ data.getAverageAttendance() }}%
                </div>
              </div>
            </div>
            <div class="performance-stat mt-3">
              <div class="stat-label">Average GPA</div>
              <p class="metric-value">{{ data.getAverageGPA() }}/4.0</p>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-exclamation-triangle me-2"></i>Students with Pending Fees
          </div>
          <div class="card-body">
            <table class="table table-sm">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="fee in getPendingFeesList()" :key="fee.id">
                  <td>{{ fee.student }}</td>
                  <td>${{ fee.amount }}</td>
                  <td>
                    <span class="badge" :class="fee.status === 'pending' ? 'bg-danger' : 'bg-warning'">
                      {{ fee.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-users me-2"></i>Class-wise Summary
          </div>
          <div class="card-body">
            <div class="row">
              <div v-for="cls in data.classes.value" :key="cls.id" class="col-md-3 mb-3">
                <div class="class-summary-card">
                  <h6>{{ cls.name }}</h6>
                  <p>
                    <i class="fas fa-users"></i>
                    <strong>{{ cls.studentCount }}/{{ cls.totalStrength }}</strong> Students
                  </p>
                  <p>
                    <i class="fas fa-user-tie"></i>
                    {{ cls.classTeacher }}
                  </p>
                  <p>
                    <i class="fas fa-door-open"></i>
                    {{ cls.room }}
                  </p>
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
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const getPassRate = () => {
  const totalResults = props.data.results.value.length
  if (totalResults === 0) return 0
  const passedResults = props.data.results.value.filter(r => r.status === 'pass').length
  return Math.round((passedResults / totalResults) * 100)
}

const getDefaultPayersCount = () => {
  const pendingFees = props.data.fees.value.filter(f => f.status === 'pending' || f.status === 'partial')
  const uniqueStudents = new Set(pendingFees.map(f => f.studentId))
  return uniqueStudents.size
}

const getPendingFeesList = () => {
  return props.data.fees.value
    .filter(f => f.status === 'pending' || f.status === 'partial')
    .slice(0, 5)
}
</script>

<style scoped>
.metric-box {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #003366;
}

.metric-box h6 {
  margin: 0 0 10px 0;
  color: #666;
  font-weight: 600;
  font-size: 12px;
  text-transform: uppercase;
}

.metric-value {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #003366;
}

.performance-stat {
  margin-bottom: 15px;
}

.stat-label {
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  font-size: 14px;
}

.class-summary-card {
  background: linear-gradient(135deg, #003366 0%, #004d99 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.class-summary-card h6 {
  margin: 0 0 15px 0;
  font-size: 16px;
  font-weight: 700;
}

.class-summary-card p {
  margin: 8px 0;
  font-size: 14px;
}

.class-summary-card i {
  margin-right: 8px;
  width: 20px;
}
</style>
