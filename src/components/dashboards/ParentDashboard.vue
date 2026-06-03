<template>
  <div class="parent-dashboard">
    <div class="row">
      <div v-for="student in data.students.value.slice(0, 1)" :key="student.id" class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-child me-2"></i>{{ student.name }}'s Profile
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-3 text-center mb-3">
                <img :src="student.photo" :alt="student.name" class="student-photo">
                <h6 class="mt-3">{{ student.name }}</h6>
                <p class="text-muted">{{ student.class }} - Roll: {{ student.rollNo }}</p>
              </div>
              <div class="col-md-9">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <div class="info-box">
                      <strong>GPA:</strong> {{ student.gpa }}/4.0
                    </div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <div class="info-box">
                      <strong>Attendance:</strong> {{ student.attendance }}%
                    </div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <div class="info-box">
                      <strong>Gender:</strong> {{ student.gender }}
                    </div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <div class="info-box">
                      <strong>DOB:</strong> {{ student.dob }}
                    </div>
                  </div>
                  <div class="col-md-12">
                    <div class="info-box">
                      <strong>Address:</strong> {{ student.address }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-graduation-cap me-2"></i>Academic Performance
          </div>
          <div class="card-body">
            <div class="performance-item">
              <span>Pass Rate:</span>
              <div class="progress">
                <div class="progress-bar bg-success" :style="{ width: getPassRate() + '%' }">
                  {{ getPassRate() }}%
                </div>
              </div>
            </div>
            <div class="performance-item mt-3">
              <span>Attendance:</span>
              <div class="progress">
                <div class="progress-bar bg-info" :style="{ width: data.getAverageAttendance() + '%' }">
                  {{ data.getAverageAttendance() }}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-credit-card me-2"></i>Fee Summary
          </div>
          <div class="card-body">
            <div class="fee-summary">
              <p><strong>Total Tuition:</strong> $1,200</p>
              <p><strong>Paid Amount:</strong> $600</p>
              <p><strong>Outstanding:</strong> <span class="badge bg-danger">$600</span></p>
              <button class="btn btn-primary btn-sm mt-3 w-100">
                <i class="fas fa-credit-card me-2"></i>Pay Now
              </button>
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
</script>

<style scoped>
.student-photo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 3px solid #003366;
  object-fit: cover;
}

.info-box {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #003366;
}

.performance-item {
  margin-bottom: 15px;
}

.performance-item span {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.fee-summary {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
}

.fee-summary p {
  margin: 12px 0;
  color: #333;
}
</style>
