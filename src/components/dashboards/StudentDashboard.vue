<template>
  <div class="student-dashboard">
    <div class="row">
      <div class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-user-graduate me-2"></i>Academic Status
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-3 text-center">
                <div class="stat-card">
                  <h6>Current GPA</h6>
                  <p class="stat-value">{{ data.getAverageGPA() }}</p>
                  <small>Out of 4.0</small>
                </div>
              </div>
              <div class="col-md-3 text-center">
                <div class="stat-card">
                  <h6>Attendance</h6>
                  <p class="stat-value">{{ data.getAverageAttendance() }}%</p>
                  <small>Good Standing</small>
                </div>
              </div>
              <div class="col-md-3 text-center">
                <div class="stat-card">
                  <h6>Pass Rate</h6>
                  <p class="stat-value">{{ getPassRate() }}%</p>
                  <small>Exams Passed</small>
                </div>
              </div>
              <div class="col-md-3 text-center">
                <div class="stat-card">
                  <h6>Due Fees</h6>
                  <p class="stat-value">${{ getPendingFeeAmount() }}</p>
                  <small>Outstanding</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-star me-2"></i>My Exam Results
          </div>
          <div class="card-body">
            <div v-for="result in data.results.value.slice(0, 4)" :key="result.id" class="result-item mb-3">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="mb-1">{{ result.exam }}</h6>
                  <small class="text-muted">Marks: {{ result.marks }}/{{ result.totalMarks }}</small>
                </div>
                <span :class="['badge', result.status === 'pass' ? 'bg-success' : 'bg-danger']">
                  {{ result.grade }}
                </span>
              </div>
              <div class="progress mt-2" style="height: 20px;">
                <div class="progress-bar" :style="{ width: result.percentage + '%', background: result.status === 'pass' ? '#28a745' : '#dc3545' }">
                  {{ result.percentage }}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-credit-card me-2"></i>Fee Status
          </div>
          <div class="card-body">
            <div v-for="fee in getStudentFees()" :key="fee.id" class="fee-item mb-3">
              <div class="d-flex justify-content-between align-items-start">
                <div>
                  <h6 class="mb-1">{{ fee.feeType }}</h6>
                  <small class="text-muted">Due: {{ fee.dueDate }}</small>
                </div>
                <div class="text-right">
                  <p class="mb-1">${{ fee.amount }}</p>
                  <span :class="['badge', fee.status === 'paid' ? 'bg-success' : fee.status === 'pending' ? 'bg-danger' : 'bg-warning']">
                    {{ fee.status }}
                  </span>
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

const getPassRate = () => {
  const totalResults = props.data.results.value.length
  if (totalResults === 0) return 0
  const passedResults = props.data.results.value.filter(r => r.status === 'pass').length
  return Math.round((passedResults / totalResults) * 100)
}

const getPendingFeeAmount = () => {
  return props.data.fees.value
    .filter(f => f.status === 'pending')
    .reduce((sum, f) => sum + f.amount, 0)
}

const getStudentFees = () => {
  return props.data.fees.value.slice(0, 3)
}
</script>

<style scoped>
.stat-card {
  background: linear-gradient(135deg, #e7f3ff 0%, #d0e8ff 100%);
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 10px;
  border-top: 4px solid #007bff;
}

.stat-card h6 {
  margin: 0 0 10px 0;
  color: #333;
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
}

.stat-value {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: #007bff;
}

.stat-card small {
  color: #666;
  font-size: 12px;
}

.result-item {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.result-item h6 {
  margin: 0;
  color: #333;
}

.fee-item {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
}

.fee-item h6 {
  margin: 0;
  color: #333;
}
</style>
