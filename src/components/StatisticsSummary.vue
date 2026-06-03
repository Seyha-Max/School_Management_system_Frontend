<template>
  <div class="statistics-summary">
    <div class="stats-row">
      <DashboardCard
        title="Total Students"
        :value="stats.totalStudents"
        icon="fas fa-users"
        type="primary"
        :trend="5"
        :trend-up="true"
      />
      <DashboardCard
        title="Total Teachers"
        :value="stats.totalTeachers"
        icon="fas fa-chalkboard-user"
        type="info"
      />
      <DashboardCard
        title="Active Classes"
        :value="stats.totalClasses"
        icon="fas fa-school"
        type="success"
      />
      <DashboardCard
        title="Average Attendance"
        :value="`${stats.avgAttendance}%`"
        icon="fas fa-check-circle"
        type="warning"
        :trend="2"
        :trend-up="true"
      />
    </div>

    <div class="stats-row">
      <DashboardCard
        title="Total Fee Collected"
        :value="stats.totalFeeCollection"
        icon="fas fa-credit-card"
        type="success"
        is-currency
      />
      <DashboardCard
        title="Pending Fees"
        :value="stats.pendingFees"
        icon="fas fa-exclamation-circle"
        type="danger"
        is-currency
      />
      <DashboardCard
        title="Outstanding Fees"
        :value="stats.outstandingFees"
        icon="fas fa-hourglass-end"
        type="warning"
        is-currency
      />
      <DashboardCard
        title="Collection Rate"
        :value="`${stats.collectionRate}%`"
        icon="fas fa-chart-pie"
        type="primary"
        :trend="3"
        :trend-up="true"
      />
    </div>

    <div class="stats-row">
      <DashboardCard
        title="Average GPA"
        :value="stats.avgGPA"
        icon="fas fa-star"
        type="primary"
      />
      <DashboardCard
        title="Pass Rate"
        :value="`${stats.passRate}%`"
        icon="fas fa-thumbs-up"
        type="success"
      />
      <DashboardCard
        title="Failed Students"
        :value="stats.failedStudents"
        icon="fas fa-thumbs-down"
        type="danger"
      />
      <DashboardCard
        title="Monthly Revenue"
        :value="stats.monthlyRevenue"
        icon="fas fa-chart-line"
        type="success"
        is-currency
        :trend="8"
        :trend-up="true"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import DashboardCard from './DashboardCard.vue'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const stats = computed(() => ({
  totalStudents: props.data.getTotalStudents(),
  totalTeachers: props.data.getTotalTeachers(),
  totalClasses: props.data.getTotalClasses(),
  avgAttendance: props.data.getAverageAttendance(),
  totalFeeCollection: props.data.getTotalFeeCollection(),
  pendingFees: props.data.getPendingFees(),
  outstandingFees: props.data.getTotalOutstandingFees(),
  collectionRate: props.data.getFeeCollectionRate(),
  avgGPA: props.data.getAverageGPA(),
  passRate: calculatePassRate(),
  failedStudents: countFailedStudents(),
  monthlyRevenue: props.data.getMonthlyRevenue()
}))

function calculatePassRate() {
  const totalResults = props.data.results.value.length
  if (totalResults === 0) return 0
  const passedResults = props.data.results.value.filter(r => r.status === 'pass').length
  return Math.round((passedResults / totalResults) * 100)
}

function countFailedStudents() {
  const failedResults = props.data.results.value.filter(r => r.status === 'fail')
  const uniqueStudents = new Set(failedResults.map(r => r.student))
  return uniqueStudents.size
}
</script>

<style scoped>
.statistics-summary {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

@media (max-width: 1200px) {
  .stats-row {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}

@media (max-width: 768px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .stats-row {
    grid-template-columns: 1fr;
  }
}
</style>
