<template>
  <div class="dashboard-container">
    <!-- Header -->
    <div class="dashboard-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-tachometer-alt"></i>
          Dashboard
        </h1>
        <p class="header-subtitle">Welcome back! Here's your school overview.</p>
      </div>
      <div class="header-date">
        <i class="fas fa-calendar"></i>
        <span>{{ currentDate }}</span>
      </div>
    </div>

    <!-- Statistics Summary -->
    <div class="row mb-4">
      <div class="col-md-3 col-sm-6 mb-3">
        <div class="dashboard-card">
          <div class="card-header">
            <i class="fas fa-users"></i> Total Students
          </div>
          <div class="card-body">
            <div class="card-stat">{{ data.getTotalStudents() }}</div>
            <p class="text-muted mb-0">Active Students</p>
          </div>
        </div>
      </div>

      <div class="col-md-3 col-sm-6 mb-3">
        <div class="dashboard-card">
          <div class="card-header">
            <i class="fas fa-chalkboard-user"></i> Total Teachers
          </div>
          <div class="card-body">
            <div class="card-stat">{{ data.getTotalTeachers() }}</div>
            <p class="text-muted mb-0">Teaching Staff</p>
          </div>
        </div>
      </div>

      <div class="col-md-3 col-sm-6 mb-3">
        <div class="dashboard-card">
          <div class="card-header">
            <i class="fas fa-building"></i> Total Classes
          </div>
          <div class="card-body">
            <div class="card-stat">{{ data.getTotalClasses() }}</div>
            <p class="text-muted mb-0">Class Sections</p>
          </div>
        </div>
      </div>

      <div class="col-md-3 col-sm-6 mb-3">
        <div class="dashboard-card">
          <div class="card-header">
            <i class="fas fa-book"></i> Total Subjects
          </div>
          <div class="card-body">
            <div class="card-stat">{{ data.getTotalSubjects() }}</div>
            <p class="text-muted mb-0">Subjects Running</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Admin Dashboard Stats -->
    <template v-if="userRole === 'admin'">
      <div class="row mb-4">
        <div class="col-md-4 mb-3">
          <div class="dashboard-card">
            <div class="card-header">
              <i class="fas fa-clipboard-check"></i> Today's Attendance
            </div>
            <div class="card-body">
              <div class="card-stat">{{ data.getTodayAttendance() }}</div>
              <p class="text-muted mb-0">Records Marked</p>
            </div>
          </div>
        </div>

      <div class="col-md-4 mb-3">
        <div class="dashboard-card">
          <div class="card-header">
            <i class="fas fa-money-bill"></i> Fee Collection
          </div>
          <div class="card-body">
            <div class="card-stat">${{ data.getTotalFeeCollection().toLocaleString() }}</div>
            <p class="text-muted mb-0">Collected This Month</p>
          </div>
        </div>
      </div>

      <div class="col-md-4 mb-3">
        <div class="dashboard-card">
          <div class="card-header">
            <i class="fas fa-exclamation-circle"></i> Pending Fees
          </div>
          <div class="card-body">
            <div class="card-stat">${{ data.getPendingFees().toLocaleString() }}</div>
            <p class="text-muted mb-0">Outstanding Amount</p>
          </div>
        </div>
      </div>
      </div>

      <div class="row">
        <div class="col-md-6 mb-4">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-header" style="background: #003366; color: white;">
              <i class="fas fa-clock"></i> Recent Notices
            </div>
            <div class="card-body">
              <div v-if="data.notices.value.length === 0" class="text-center py-4 text-muted">
                <i class="fas fa-inbox" style="font-size: 2rem;"></i>
                <p class="mt-2">No notices yet</p>
              </div>
              <div v-for="notice in data.notices.value.slice(0, 5)" :key="notice.id" class="mb-3 pb-3 border-bottom">
                <div class="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 class="mb-1 text-primary">{{ notice.title }}</h6>
                    <small class="text-muted">{{ notice.date }}</small>
                  </div>
                  <span v-if="notice.importance === 'high'" class="badge bg-danger">Urgent</span>
                  <span v-else-if="notice.importance === 'medium'" class="badge bg-warning">Important</span>
                  <span v-else class="badge bg-info">Info</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-header" style="background: #003366; color: white;">
              <i class="fas fa-users"></i> Recent Students
            </div>
            <div class="card-body">
              <div v-if="data.students.value.length === 0" class="text-center py-4 text-muted">
                <i class="fas fa-inbox" style="font-size: 2rem;"></i>
                <p class="mt-2">No students yet</p>
              </div>
              <div v-for="student in data.students.value.slice(0, 5)" :key="student.id" class="mb-3 pb-3 border-bottom">
                <div class="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 class="mb-0">{{ student.avatar }} {{ student.name }}</h6>
                    <small class="text-muted">{{ student.class }} - Roll: {{ student.rollNo }}</small>
                  </div>
                  <span :class="['badge', student.status === 'active' ? 'bg-success' : 'bg-danger']">
                    {{ student.status }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Teacher Dashboard -->
    <template v-else-if="userRole === 'teacher'">
      <div class="card shadow-sm mt-4" style="border: none; border-radius: 8px;">
        <div class="card-header" style="background: #003366; color: white;">
          <i class="fas fa-tasks"></i> My Classes & Subjects
        </div>
        <div class="card-body">
          <div class="row">
            <div v-for="subject in teacherSubjects.value.slice(0, 3)" :key="subject.id" class="col-md-4 mb-3">
              <div class="card" style="border: 1px solid #E9ECEF;">
                <div class="card-body">
                  <h5 class="card-title text-primary">{{ subject.subject_name || subject.name }}</h5>
                  <p class="card-text text-muted mb-2">Code: {{ subject.code || subject.subject_code || '' }}</p>
                  <small class="text-muted">Classes: {{ subject.classes || '' }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Student Dashboard -->
    <template v-else-if="userRole === 'student'">
      <div class="row mt-4">
        <div class="col-md-6 mb-4">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-header" style="background: #003366; color: white;">
              <i class="fas fa-file-alt"></i> My Results
            </div>
            <div class="card-body">
              <div v-if="data.results.value.length === 0" class="text-center py-4 text-muted">
                <i class="fas fa-inbox" style="font-size: 2rem;"></i>
                <p class="mt-2">No results yet</p>
              </div>
              <div v-for="result in studentResults.value.slice(0, 3)" :key="result.id" class="mb-3 pb-3 border-bottom">
                <div class="d-flex justify-content-between">
                  <div>
                    <h6 class="mb-1">{{ result.exam }}</h6>
                    <small class="text-muted">Marks: {{ result.marks }}/{{ result.totalMarks }}</small>
                  </div>
                  <span :class="['badge', result.status === 'pass' ? 'bg-success' : 'bg-danger']">
                    {{ result.grade }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-header" style="background: #003366; color: white;">
              <i class="fas fa-tasks"></i> My Homework
            </div>
            <div class="card-body">
              <div v-if="data.homework.value.length === 0" class="text-center py-4 text-muted">
                <i class="fas fa-inbox" style="font-size: 2rem;"></i>
                <p class="mt-2">No homework yet</p>
              </div>
              <div v-for="hw in data.homework.value.slice(0, 3)" :key="hw.id" class="mb-3 pb-3 border-bottom">
                <h6 class="mb-1">{{ hw.title }}</h6>
                <small class="text-muted d-block">Subject: {{ hw.subject }}</small>
                <small class="text-muted">Due: {{ hw.dueDate }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Parent Dashboard -->
    <template v-else-if="userRole === 'parent'">
      <div class="card shadow-sm mt-4" style="border: none; border-radius: 8px;">
        <div class="card-header" style="background: #003366; color: white;">
          <i class="fas fa-child"></i> Child's Academic Progress
        </div>
        <div class="card-body">
          <div v-for="student in data.students.value.slice(0, 1)" :key="student.id" class="mb-4">
            <h5>{{ student.avatar }} {{ student.name }}</h5>
            <p class="text-muted">{{ student.class }} - Roll: {{ student.rollNo }}</p>
            <div class="row mt-3">
              <div class="col-md-4">
                <small class="text-muted">Attendance Percentage</small>
                <div class="progress mt-2" style="height: 25px;">
                  <div class="progress-bar bg-success" style="width: 85%;">85%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Accountant Dashboard -->
    <template v-else-if="userRole === 'accountant'">
      <div class="row mt-4">
        <div class="col-md-4 mb-3">
          <div class="dashboard-card">
            <div class="card-header">
              <i class="fas fa-check-circle"></i> Paid Fees
            </div>
            <div class="card-body">
              <div class="card-stat">${{ data.getTotalFeeCollection().toLocaleString() }}</div>
              <p class="text-muted mb-0">Collected Amount</p>
            </div>
          </div>
        </div>

        <div class="col-md-4 mb-3">
          <div class="dashboard-card">
            <div class="card-header">
              <i class="fas fa-hourglass-end"></i> Pending
            </div>
            <div class="card-body">
              <div class="card-stat">{{ data.getPendingFees() }}</div>
              <p class="text-muted mb-0">Outstanding Invoices</p>
            </div>
          </div>
        </div>

        <div class="col-md-4 mb-3">
          <div class="dashboard-card">
            <div class="card-header">
              <i class="fas fa-users-cog"></i> Total Students
            </div>
            <div class="card-body">
              <div class="card-stat">{{ data.getTotalStudents() }}</div>
              <p class="text-muted mb-0">With Fees Pending</p>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Receptionist Dashboard -->
    <template v-else-if="userRole === 'receptionist'">
      <div class="row mt-4">
        <div class="col-md-6 mb-4">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-header" style="background: #003366; color: white;">
              <i class="fas fa-phone"></i> Quick Links
            </div>
            <div class="card-body">
              <router-link to="/students" class="btn btn-outline-primary w-100 mb-2">
                <i class="fas fa-users me-2"></i>Manage Students
              </router-link>
              <router-link to="/fees" class="btn btn-outline-primary w-100 mb-2">
                <i class="fas fa-money-bill me-2"></i>Collect Fees
              </router-link>
              <router-link to="/notices/create" class="btn btn-outline-primary w-100">
                <i class="fas fa-bell me-2"></i>Send Notice
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/authStore.js'
import { useDataStore } from '../stores/dataStore.js'
import { computed, onMounted, ref } from 'vue'

const auth = useAuthStore()
const data = useDataStore()

const currentDate = ref('')

const userRole = computed(() => auth.currentUser?.role || 'admin')

const teacherRecord = computed(() => auth.currentUser ? data.findTeacherByUserId(auth.currentUser.id) : null)
const teacherSubjects = computed(() => (teacherRecord.value ? data.getSubjectsForTeacher(teacherRecord.value.id) : []))

const studentRecord = computed(() => auth.currentUser ? data.findStudentByUserId(auth.currentUser.id) : null)
const studentResults = computed(() => (studentRecord.value ? data.getResultsForStudent(studentRecord.value.id) : []))

onMounted(() => {
  const today = new Date()
  currentDate.value = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  // load core collections for dashboard widgets
  data.fetchCoreData().catch(() => {})
})
</script>

<style scoped>
.dashboard-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%);
  min-height: 100vh;
  padding: 30px 20px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.header-content {
  flex: 1;
}

.page-title {
  margin: 0 0 10px 0;
  font-size: 32px;
  font-weight: 700;
  color: #003366;
  display: flex;
  align-items: center;
  gap: 15px;
}

.header-subtitle {
  margin: 0;
  color: #666;
  font-size: 16px;
}

.header-date {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  color: #003366;
  font-weight: 600;
  background: linear-gradient(135deg, rgba(0, 51, 102, 0.1) 0%, rgba(0, 51, 102, 0.05) 100%);
  padding: 12px 20px;
  border-radius: 8px;
}

.dashboard-card {
  background: white;
  border: none;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.dashboard-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
}

.dashboard-card .card-header {
  background: #003366;
  color: white;
  border-radius: 8px 8px 0 0;
  border: none;
  padding: 1rem;
  font-weight: 600;
}

.dashboard-card .card-stat {
  font-size: 2rem;
  font-weight: 700;
  color: #003366;
  margin: 1rem 0;
}

.card {
  border: none;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.card-header {
  background: #003366;
  color: white;
  border: none;
  border-radius: 8px 8px 0 0;
}

@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
    text-align: center;
    gap: 20px;
    padding: 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .header-date {
    width: 100%;
    justify-content: center;
  }
}
</style>
