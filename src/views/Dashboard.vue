<template>
  <div>
    <div class="d-flex align-items-center justify-content-between mb-4">
      <div>
        <h1 class="page-title mb-0">
          <i class="fas fa-tachometer-alt"></i> Dashboard
        </h1>
        <p class="text-muted mb-0 small mt-1">
          Welcome back, <strong>{{ currentUser?.name || currentUser?.email || 'User' }}</strong>
          <span class="badge ms-2" :class="roleBadge">{{ roleLabel }}</span>
        </p>
      </div>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary"></div>
      <p class="mt-2 text-muted">Loading dashboard…</p>
    </div>

    <!-- ==================== ADMIN DASHBOARD ==================== -->
    <template v-if="isAdmin && !loading">
      <div class="row g-3 mb-4">
        <div class="col-xl-3 col-md-6">
          <div class="stat-card blue" @click="$router.push('/students')" style="cursor:pointer">
            <div class="stat-icon"><i class="fas fa-user-graduate"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ data.students.value.length }}</div>
              <div class="stat-label">Total Students</div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-md-6">
          <div class="stat-card green" @click="$router.push('/teachers')" style="cursor:pointer">
            <div class="stat-icon"><i class="fas fa-chalkboard-teacher"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ data.teachers.value.length }}</div>
              <div class="stat-label">Total Teachers</div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-md-6">
          <div class="stat-card orange" @click="$router.push('/classes')" style="cursor:pointer">
            <div class="stat-icon"><i class="fas fa-building"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ data.classes.value.length }}</div>
              <div class="stat-label">Total Classes</div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-md-6">
          <div class="stat-card purple" @click="$router.push('/subjects')" style="cursor:pointer">
            <div class="stat-icon"><i class="fas fa-book"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ data.subjects.value.length }}</div>
              <div class="stat-label">Total Subjects</div>
            </div>
          </div>
        </div>
      </div>
      <div class="row g-3">
        <div class="col-lg-6">
          <div class="card shadow-sm table-card">
            <div class="card-header">
              <i class="fas fa-user-graduate me-2"></i>Recent Students
              <router-link to="/students" class="float-end small text-white opacity-75">View all →</router-link>
            </div>
            <div class="card-body p-0">
              <table class="table table-hover mb-0 small">
                <thead><tr><th>Name</th><th>Class</th><th>Section</th><th>Attendance</th></tr></thead>
                <tbody>
                  <tr v-if="data.students.value.length === 0"><td colspan="4" class="text-center text-muted py-3">No students yet</td></tr>
                  <tr v-for="s in data.students.value.slice(0,5)" :key="s.id">
                    <td><span class="avatar-xs">{{ initials(s) }}</span>{{ fullName(s) }}</td>
                    <td>{{ data.className(s.class_id) || '—' }}</td>
                    <td>{{ data.sectionName(s.section_id) || '—' }}</td>
                    <td><span :class="['badge', data.attendanceRateForStudent(s.id) >= 75 ? 'bg-success' : 'bg-warning text-dark']">{{ data.attendanceRateForStudent(s.id) }}%</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="card shadow-sm table-card">
            <div class="card-header">
              <i class="fas fa-chalkboard-teacher me-2"></i>Teachers
              <router-link to="/teachers" class="float-end small text-white opacity-75">View all →</router-link>
            </div>
            <div class="card-body p-0">
              <table class="table table-hover mb-0 small">
                <thead><tr><th>Name</th><th>Email</th><th>Classes</th></tr></thead>
                <tbody>
                  <tr v-if="data.teachers.value.length === 0"><td colspan="3" class="text-center text-muted py-3">No teachers yet</td></tr>
                  <tr v-for="t in data.teachers.value.slice(0,5)" :key="t.id">
                    <td><span class="avatar-xs green">{{ tInitials(t) }}</span>{{ data.teacherName(t) || t.name }}</td>
                    <td class="small">{{ t.user?.email ?? t.email ?? '—' }}</td>
                    <td>
                      <span v-for="cls in tClasses(t.id)" :key="cls" class="badge bg-primary me-1">{{ cls }}</span>
                      <span v-if="!tClasses(t.id).length" class="text-muted">—</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="card shadow-sm table-card">
            <div class="card-header"><i class="fas fa-building me-2"></i>Classes<router-link to="/classes" class="float-end small text-white opacity-75">View all →</router-link></div>
            <div class="card-body p-0">
              <table class="table table-hover mb-0 small">
                <thead><tr><th>Class</th><th>Students</th><th>Sections</th></tr></thead>
                <tbody>
                  <tr v-if="data.classes.value.length === 0"><td colspan="3" class="text-center text-muted py-3">No classes yet</td></tr>
                  <tr v-for="cls in data.classes.value.slice(0,5)" :key="cls.id">
                    <td><strong>{{ cls.class_name }}</strong></td>
                    <td><span class="badge bg-primary">{{ studentCount(cls.id) }}</span></td>
                    <td><span class="badge bg-secondary">{{ sectionCount(cls.id) }}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="card shadow-sm table-card">
            <div class="card-header"><i class="fas fa-book me-2"></i>Subjects<router-link to="/subjects" class="float-end small text-white opacity-75">View all →</router-link></div>
            <div class="card-body p-0">
              <table class="table table-hover mb-0 small">
                <thead><tr><th>Subject</th><th>Teachers</th></tr></thead>
                <tbody>
                  <tr v-if="data.subjects.value.length === 0"><td colspan="2" class="text-center text-muted py-3">No subjects yet</td></tr>
                  <tr v-for="sub in data.subjects.value.slice(0,5)" :key="sub.id">
                    <td><strong>{{ sub.subject_name }}</strong></td>
                    <td><span class="text-muted">{{ subjectTeacherCount(sub.id) }} teacher(s)</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- ==================== TEACHER DASHBOARD ==================== -->
    <template v-if="isTeacher && !loading">
      <div class="row g-3 mb-4">
        <div class="col-md-4">
          <div class="stat-card blue" @click="$router.push('/students')" style="cursor:pointer">
            <div class="stat-icon"><i class="fas fa-user-graduate"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ data.students.value.length }}</div>
              <div class="stat-label">Total Students</div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card purple" @click="$router.push('/subjects')" style="cursor:pointer">
            <div class="stat-icon"><i class="fas fa-book"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ data.subjects.value.length }}</div>
              <div class="stat-label">Subjects</div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card orange" @click="$router.push('/classes')" style="cursor:pointer">
            <div class="stat-icon"><i class="fas fa-building"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ data.classes.value.length }}</div>
              <div class="stat-label">Classes</div>
            </div>
          </div>
        </div>
      </div>
      <div class="row g-3">
        <div class="col-lg-6">
          <div class="card shadow-sm table-card">
            <div class="card-header"><i class="fas fa-user-graduate me-2"></i>Recent Students<router-link to="/students" class="float-end small text-white opacity-75">View all →</router-link></div>
            <div class="card-body p-0">
              <table class="table table-hover mb-0 small">
                <thead><tr><th>Name</th><th>Class</th><th>Attendance</th></tr></thead>
                <tbody>
                  <tr v-if="data.students.value.length === 0"><td colspan="3" class="text-center text-muted py-3">No students yet</td></tr>
                  <tr v-for="s in data.students.value.slice(0,5)" :key="s.id">
                    <td><span class="avatar-xs">{{ initials(s) }}</span>{{ fullName(s) }}</td>
                    <td>{{ data.className(s.class_id) || '—' }}</td>
                    <td><span :class="['badge', data.attendanceRateForStudent(s.id) >= 75 ? 'bg-success' : 'bg-warning text-dark']">{{ data.attendanceRateForStudent(s.id) }}%</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="card shadow-sm table-card">
            <div class="card-header"><i class="fas fa-book me-2"></i>Subjects<router-link to="/subjects" class="float-end small text-white opacity-75">View all →</router-link></div>
            <div class="card-body p-0">
              <table class="table table-hover mb-0 small">
                <thead><tr><th>Subject</th><th>Assigned Teachers</th></tr></thead>
                <tbody>
                  <tr v-if="data.subjects.value.length === 0"><td colspan="2" class="text-center text-muted py-3">No subjects yet</td></tr>
                  <tr v-for="sub in data.subjects.value.slice(0,5)" :key="sub.id">
                    <td><strong>{{ sub.subject_name }}</strong></td>
                    <td><span class="text-muted">{{ subjectTeacherCount(sub.id) }}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- ==================== STUDENT DASHBOARD ==================== -->
    <template v-if="isStudent && !loading">
      <!-- My Class Info -->
      <div class="row g-3 mb-4">
        <div class="col-md-4">
          <div class="stat-card blue">
            <div class="stat-icon"><i class="fas fa-building"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ myClass?.class_name || '—' }}</div>
              <div class="stat-label">My Class</div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card orange">
            <div class="stat-icon"><i class="fas fa-layer-group"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ mySection?.section_name || '—' }}</div>
              <div class="stat-label">My Section</div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card green">
            <div class="stat-icon"><i class="fas fa-users"></i></div>
            <div class="stat-info">
              <div class="stat-value">{{ classmates }}</div>
              <div class="stat-label">Classmates</div>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-3">
        <!-- Attendance Chart -->
        <div class="col-lg-5">
          <div class="card shadow-sm h-100">
            <div class="card-header-blue">
              <i class="fas fa-chart-pie me-2"></i>My Attendance
            </div>
            <div class="card-body">
              <!-- Donut chart via CSS -->
              <div class="att-donut-wrap">
                <div class="att-donut">
                  <svg viewBox="0 0 120 120" width="140" height="140">
                    <!-- Background circle -->
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#f0f0f0" stroke-width="14"/>
                    <!-- Present arc (green) -->
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#28a745" stroke-width="14"
                      :stroke-dasharray="`${myAtt.rate * 3.14} ${314 - myAtt.rate * 3.14}`"
                      stroke-dashoffset="78.5" transform="rotate(-90 60 60)" />
                    <text x="60" y="55" text-anchor="middle" font-size="18" font-weight="700" fill="#003366">{{ myAtt.rate }}%</text>
                    <text x="60" y="71" text-anchor="middle" font-size="9" fill="#666">Attendance</text>
                  </svg>
                </div>
              </div>

              <div class="att-bars mt-3">
                <div class="att-bar-row">
                  <span class="att-dot green"></span>
                  <span class="att-bar-label">Present</span>
                  <div class="att-bar-track"><div class="att-bar-fill green" :style="`width:${myAtt.total > 0 ? Math.round(myAtt.present/myAtt.total*100) : 0}%`"></div></div>
                  <span class="att-bar-num">{{ myAtt.present }}</span>
                </div>
                <div class="att-bar-row">
                  <span class="att-dot red"></span>
                  <span class="att-bar-label">Absent</span>
                  <div class="att-bar-track"><div class="att-bar-fill red" :style="`width:${myAtt.total > 0 ? Math.round(myAtt.absent/myAtt.total*100) : 0}%`"></div></div>
                  <span class="att-bar-num">{{ myAtt.absent }}</span>
                </div>
                <div class="att-bar-row">
                  <span class="att-dot orange"></span>
                  <span class="att-bar-label">Late</span>
                  <div class="att-bar-track"><div class="att-bar-fill orange" :style="`width:${myAtt.total > 0 ? Math.round(myAtt.late/myAtt.total*100) : 0}%`"></div></div>
                  <span class="att-bar-num">{{ myAtt.late }}</span>
                </div>
              </div>
              <div class="text-center text-muted small mt-2">Total: {{ myAtt.total }} recorded day(s)</div>
            </div>
          </div>
        </div>

        <!-- My Teachers -->
        <div class="col-lg-4">
          <div class="card shadow-sm h-100">
            <div class="card-header-blue"><i class="fas fa-chalkboard-teacher me-2"></i>My Teachers</div>
            <div class="card-body p-0">
              <div v-if="myTeachers.length === 0" class="text-center text-muted py-4 small">No teachers assigned to your class.</div>
              <div v-for="t in myTeachers" :key="t.id" class="teacher-row">
                <div class="avatar-sm-t">{{ tInitials(t) }}</div>
                <div>
                  <div class="fw-semibold small">{{ data.teacherName(t) || t.name }}</div>
                  <div class="text-muted" style="font-size:.72rem">{{ t.email || '' }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Attendance -->
        <div class="col-lg-3">
          <div class="card shadow-sm h-100">
            <div class="card-header-blue"><i class="fas fa-calendar-alt me-2"></i>Recent Records</div>
            <div class="card-body p-0">
              <div v-if="recentAtt.length === 0" class="text-center text-muted py-4 small">No records yet.</div>
              <div v-for="rec in recentAtt" :key="rec.id" class="att-record-row">
                <div>
                  <div class="small fw-semibold">{{ rec.date || '—' }}</div>
                </div>
                <span :class="['badge', rec.status === 'present' ? 'bg-success' : rec.status === 'late' ? 'bg-warning text-dark' : 'bg-danger']">
                  {{ rec.status }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useDataStore } from '../stores/dataStore.js'
import { useAuth } from '../stores/authStore.js'

const data = useDataStore()
const auth = useAuth()

const currentUser = computed(() => auth.currentUser.value)
const role = computed(() => auth.userRole.value)
const isAdmin = computed(() => role.value === 'admin')
const isTeacher = computed(() => role.value === 'teacher')
const isStudent = computed(() => role.value === 'student')

const roleBadge = computed(() => {
  if (isAdmin.value) return 'bg-danger'
  if (isTeacher.value) return 'bg-success'
  if (isStudent.value) return 'bg-primary'
  return 'bg-secondary'
})
const roleLabel = computed(() => { const r = role.value; return r.charAt(0).toUpperCase() + r.slice(1) })
const loading = computed(() => data.loading.value)

const fullName = (s) => [s.firstname, s.lastname].filter(Boolean).join(' ') || s.name || s.email || ''
const initials = (s) => fullName(s).split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'S'
const tInitials = (t) => (data.teacherName(t) || t.name || 'T').split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase()
const studentCount = (cid) => data.students.value.filter(s => Number(s.class_id) === Number(cid)).length
const sectionCount = (cid) => data.sections.value.filter(s => Number(s.class_id) === Number(cid)).length
const tClasses = (tid) => data.teacherClasses.value.filter(tc => Number(tc.teacher_id) === Number(tid)).map(tc => data.className(tc.class_id)).filter(Boolean)
const subjectTeacherCount = (sid) => new Set(data.teacherSubjects.value.filter(ts => Number(ts.subject_id) === Number(sid)).map(ts => ts.teacher_id)).size

// Student-specific computed
const myStudentRecord = computed(() => {
  if (!currentUser.value?.id) return null
  return data.students.value.find(s => Number(s.user_id) === Number(currentUser.value.id)) || null
})
const myClass = computed(() => {
  if (!myStudentRecord.value?.class_id) return null
  return data.classes.value.find(c => Number(c.id) === Number(myStudentRecord.value.class_id)) || null
})
const mySection = computed(() => {
  if (!myStudentRecord.value?.section_id) return null
  return data.sections.value.find(s => Number(s.id) === Number(myStudentRecord.value.section_id)) || null
})
const classmates = computed(() => {
  if (!myStudentRecord.value?.class_id) return 0
  return data.students.value.filter(s => Number(s.class_id) === Number(myStudentRecord.value.class_id)).length
})
const myTeachers = computed(() => {
  if (!myStudentRecord.value?.class_id) return []
  const tids = [...new Set(data.teacherClasses.value.filter(tc => Number(tc.class_id) === Number(myStudentRecord.value.class_id)).map(tc => tc.teacher_id))]
  return tids.map(tid => data.teachers.value.find(t => Number(t.id) === Number(tid))).filter(Boolean)
})
const myAtt = computed(() => {
  const sid = myStudentRecord.value?.id
  if (!sid) return { total: 0, present: 0, absent: 0, late: 0, rate: 0 }
  const records = data.attendance.value.filter(a => Number(a.student_id) === Number(sid))
  const total = records.length
  const present = records.filter(a => a.status === 'present').length
  const absent = records.filter(a => a.status === 'absent').length
  const late = records.filter(a => a.status === 'late').length
  return { total, present, absent, late, rate: total > 0 ? Math.round((present / total) * 100) : 0 }
})
const recentAtt = computed(() => {
  const sid = myStudentRecord.value?.id
  if (!sid) return []
  return data.attendance.value.filter(a => Number(a.student_id) === Number(sid)).slice(-8).reverse()
})

onMounted(() => data.fetchCoreData())
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: .75rem; }
.stat-card {
  border-radius: 12px; padding: 1.25rem 1.5rem;
  display: flex; align-items: center; gap: 1.25rem;
  color: white; box-shadow: 0 4px 12px rgba(0,0,0,.1);
  transition: transform .15s;
}
.stat-card:hover { transform: translateY(-2px); }
.stat-card.blue   { background: linear-gradient(135deg,#003366,#0066cc); }
.stat-card.green  { background: linear-gradient(135deg,#1a7a4a,#28a745); }
.stat-card.orange { background: linear-gradient(135deg,#b35900,#fd7e14); }
.stat-card.purple { background: linear-gradient(135deg,#5c2d91,#8b5cf6); }
.stat-icon { font-size: 2rem; opacity: .85; }
.stat-value { font-size: 1.9rem; font-weight: 700; line-height: 1; }
.stat-label { font-size: .82rem; opacity: .9; margin-top: .25rem; }

.table-card { border: none; border-radius: 10px; overflow: hidden; }
.card-header { background: #003366; color: white; font-weight: 600; padding: .75rem 1rem; }
.card-header-blue { background: #003366; color: white; font-weight: 600; padding: .75rem 1rem; border-radius: 0; }
.card { border: none; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,.07) !important; }
.table thead { background: #f0f4fa; }
.table thead th { color: #003366; font-size: .78rem; font-weight: 700; border: none; }
.table tbody tr:hover { background: #f8f9fa; }
.avatar-xs {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border-radius: 50%;
  background: #003366; color: white; font-size: .58rem; font-weight: 700; margin-right: .35rem;
}
.avatar-xs.green { background: #1a7a4a; }

/* Student attendance chart */
.att-donut-wrap { display: flex; justify-content: center; }
.att-bars { padding: 0 .25rem; }
.att-bar-row { display: flex; align-items: center; gap: .5rem; margin-bottom: .5rem; }
.att-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.att-dot.green { background: #28a745; }
.att-dot.red   { background: #dc3545; }
.att-dot.orange{ background: #fd7e14; }
.att-bar-label { font-size: .78rem; color: #555; width: 48px; }
.att-bar-track { flex: 1; height: 8px; background: #f0f0f0; border-radius: 4px; overflow: hidden; }
.att-bar-fill  { height: 100%; border-radius: 4px; transition: width .4s; min-width: 2px; }
.att-bar-fill.green  { background: #28a745; }
.att-bar-fill.red    { background: #dc3545; }
.att-bar-fill.orange { background: #fd7e14; }
.att-bar-num { font-size: .78rem; font-weight: 700; color: #333; width: 24px; text-align: right; }

/* Teacher rows */
.teacher-row {
  display: flex; align-items: center; gap: .6rem;
  padding: .5rem 1rem; border-bottom: 1px solid #f0f0f0;
}
.teacher-row:last-child { border-bottom: none; }
.avatar-sm-t {
  width: 34px; height: 34px; border-radius: 50%;
  background: #1a7a4a; color: white; font-size: .65rem;
  font-weight: 700; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}

/* Attendance records */
.att-record-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: .45rem 1rem; border-bottom: 1px solid #f0f0f0;
  font-size: .82rem;
}
.att-record-row:last-child { border-bottom: none; }
</style>
