<template>
  <div>
    <h1 class="page-title"><i class="fas fa-chart-bar"></i> Attendance Report</h1>

    <div class="card shadow-sm mb-4 filter-card">
      <div class="card-body">
        <div class="row g-3 align-items-end">
          <div class="col-md-3">
            <label class="form-label">Class</label>
            <select v-model="filter.class_id" class="form-select form-select-sm" @change="filter.section_id = ''">
              <option value="">All Classes</option>
              <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.class_name }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <label class="form-label">Section</label>
            <select v-model="filter.section_id" class="form-select form-select-sm">
              <option value="">All Sections</option>
              <option v-for="sec in filteredSections" :key="sec.id" :value="sec.id">{{ sec.section_name }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <label class="form-label">From Date</label>
            <input v-model="filter.from" type="date" class="form-control form-control-sm" />
          </div>
          <div class="col-md-3">
            <label class="form-label">To Date</label>
            <input v-model="filter.to" type="date" class="form-control form-control-sm" />
          </div>
          <div class="col-12">
            <button class="btn btn-primary btn-sm" @click="loadReport" :disabled="loading">
              <i class="fas fa-search me-2"></i>Generate Report
            </button>
            <button v-if="reportStudents.length" class="btn btn-outline-secondary btn-sm ms-2" @click="exportCsv">
              <i class="fas fa-download me-2"></i>Export CSV
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Summary cards -->
    <div v-if="reportStudents.length" class="row g-3 mb-4">
      <div class="col-md-3">
        <div class="summary-card blue">
          <div class="sc-value">{{ reportStudents.length }}</div>
          <div class="sc-label">Total Students</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="summary-card green">
          <div class="sc-value">{{ avgRate }}%</div>
          <div class="sc-label">Avg Attendance</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="summary-card orange">
          <div class="sc-value">{{ below75 }}</div>
          <div class="sc-label">Below 75%</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="summary-card purple">
          <div class="sc-value">{{ perfect }}</div>
          <div class="sc-label">100% Attendance</div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="alert alert-info"><i class="fas fa-spinner fa-spin me-2"></i>Loading…</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-if="reportStudents.length" class="table-responsive">
      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Section</th>
            <th>Total Days</th>
            <th>Present</th>
            <th>Absent</th>
            <th>Late</th>
            <th>% Attendance</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in reportStudents" :key="s.id">
            <td>
              <div class="d-flex align-items-center gap-2">
                <div class="avatar-sm">{{ initials(s) }}</div>
                <span class="fw-semibold">{{ fullName(s) }}</span>
              </div>
            </td>
            <td><span class="badge bg-primary">{{ data.className(s.class_id) || '—' }}</span></td>
            <td><span class="badge bg-secondary">{{ data.sectionName(s.section_id) || '—' }}</span></td>
            <td class="text-center fw-semibold">{{ stats(s.id).total }}</td>
            <td class="text-center text-success fw-semibold">{{ stats(s.id).present }}</td>
            <td class="text-center text-danger fw-semibold">{{ stats(s.id).absent }}</td>
            <td class="text-center text-warning fw-semibold">{{ stats(s.id).late }}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <div class="progress flex-grow-1" style="height:10px;">
                  <div class="progress-bar" :class="rateBg(stats(s.id).rate)" :style="`width:${stats(s.id).rate}%`"></div>
                </div>
                <span class="fw-semibold small">{{ stats(s.id).rate }}%</span>
              </div>
            </td>
            <td>
              <span :class="['badge', rateStatus(stats(s.id).rate).cls]">
                {{ rateStatus(stats(s.id).rate).label }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else-if="!loading" class="text-center text-muted py-5">
      <i class="fas fa-chart-bar fa-3x mb-3 d-block opacity-25"></i>
      Select filters and click "Generate Report" to view data.
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const data = useDataStore()
const loading = ref(false)
const error = ref('')
const reportStudents = ref([])

const filter = reactive({ class_id: '', section_id: '', from: '', to: '' })
const classes = computed(() => data.classes.value)
const sections = computed(() => data.sections.value)
const filteredSections = computed(() =>
  !filter.class_id ? sections.value
    : sections.value.filter(s => Number(s.class_id) === Number(filter.class_id))
)

const fullName = (s) => [s.firstname, s.lastname].filter(Boolean).join(' ') || s.name || s.email || ''
const initials = (s) => fullName(s).split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'S'

const stats = (sid) => {
  let records = data.attendance.value.filter(a => Number(a.student_id) === Number(sid))
  if (filter.from) records = records.filter(a => a.date >= filter.from)
  if (filter.to) records = records.filter(a => a.date <= filter.to)
  const total = records.length
  const present = records.filter(a => a.status === 'present').length
  const absent = records.filter(a => a.status === 'absent').length
  const late = records.filter(a => a.status === 'late').length
  const rate = total > 0 ? Math.round((present / total) * 100) : 0
  return { total, present, absent, late, rate }
}

const rateBg = (r) => r >= 75 ? 'bg-success' : r >= 50 ? 'bg-warning' : 'bg-danger'
const rateStatus = (r) => {
  if (r >= 75) return { label: 'Good', cls: 'bg-success' }
  if (r >= 50) return { label: 'At Risk', cls: 'bg-warning text-dark' }
  return { label: 'Critical', cls: 'bg-danger' }
}

const avgRate = computed(() => {
  if (!reportStudents.value.length) return 0
  const sum = reportStudents.value.reduce((a, s) => a + stats(s.id).rate, 0)
  return Math.round(sum / reportStudents.value.length)
})
const below75 = computed(() => reportStudents.value.filter(s => stats(s.id).rate < 75).length)
const perfect = computed(() => reportStudents.value.filter(s => stats(s.id).rate === 100).length)

const loadReport = async () => {
  loading.value = true
  error.value = ''
  try {
    await Promise.all([data.fetchStudents(), data.fetchAttendance(), data.fetchClasses(), data.fetchSections()])
    reportStudents.value = data.students.value.filter(s => {
      const classMatch = !filter.class_id || Number(s.class_id) === Number(filter.class_id)
      const sectionMatch = !filter.section_id || Number(s.section_id) === Number(filter.section_id)
      return classMatch && sectionMatch
    })
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load report.')
  } finally { loading.value = false }
}

const exportCsv = () => {
  const rows = [['Student', 'Class', 'Section', 'Total', 'Present', 'Absent', 'Late', 'Rate%']]
  reportStudents.value.forEach(s => {
    const st = stats(s.id)
    rows.push([fullName(s), data.className(s.class_id), data.sectionName(s.section_id),
      st.total, st.present, st.absent, st.late, st.rate])
  })
  const csv = rows.map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `attendance_report_${new Date().toISOString().split('T')[0]}.csv`
  a.click()
}

onMounted(() => Promise.all([data.fetchClasses(), data.fetchSections()]))
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: .75rem; margin-bottom: 1.5rem; }
.filter-card { border: none; border-radius: 8px; }
.form-label { color: #003366; font-weight: 600; font-size: .82rem; margin-bottom: .25rem; }
.table { background: white; border-radius: 8px; font-size: .875rem; }
.table thead { background: #003366; color: white; }
.table thead th { border: none; white-space: nowrap; font-size: .78rem; font-weight: 600; }
.avatar-sm {
  width: 30px; height: 30px; border-radius: 50%; background: #003366;
  color: white; font-size: .6rem; font-weight: 700; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
.summary-card {
  border-radius: 10px; padding: 1rem 1.25rem; color: white;
  box-shadow: 0 4px 10px rgba(0,0,0,.1); text-align: center;
}
.summary-card.blue   { background: linear-gradient(135deg,#003366,#0066cc); }
.summary-card.green  { background: linear-gradient(135deg,#1a7a4a,#28a745); }
.summary-card.orange { background: linear-gradient(135deg,#b35900,#fd7e14); }
.summary-card.purple { background: linear-gradient(135deg,#5c2d91,#8b5cf6); }
.sc-value { font-size: 1.8rem; font-weight: 700; }
.sc-label { font-size: .78rem; opacity: .88; }
</style>
