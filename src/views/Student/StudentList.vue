<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-user-graduate"></i> Students</h1>
      <router-link v-if="can('canManageStudents')" to="/students/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Student
      </router-link>
    </div>

    <div class="card shadow-sm mb-3 filter-card">
      <div class="card-body py-2">
        <div class="row g-2 align-items-end">
          <div class="col-md-3">
            <input v-model="search" type="text" class="form-control form-control-sm" placeholder="Search name, phone…" />
          </div>
          <div class="col-md-3">
            <select v-model="filterClass" class="form-select form-select-sm" @change="filterSection = ''">
              <option value="">All Classes</option>
              <option v-for="c in classes" :key="c.id" :value="c.id">{{ c.class_name }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <select v-model="filterSection" class="form-select form-select-sm">
              <option value="">All Sections</option>
              <option v-for="s in filteredSections" :key="s.id" :value="s.id">{{ s.section_name }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <select v-model="filterGender" class="form-select form-select-sm">
              <option value="">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="alert alert-info"><i class="fas fa-spinner fa-spin me-2"></i>Loading students…</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="table-responsive">
      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Class</th>
            <th>Section</th>
            <th>Parent</th>
            <th>Parent Phone</th>
            <th>Attendance</th>
            <th v-if="can('canManageStudents')">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filtered.length === 0 && !loading">
            <td :colspan="can('canManageStudents') ? 12 : 11" class="text-center py-4 text-muted">No students found</td>
          </tr>
          <tr v-for="s in filtered" :key="s.id">
            <td class="text-muted small">{{ s.id }}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <div class="avatar-sm">{{ initials(s) }}</div>
                <div>
                  <div class="fw-semibold">{{ fullName(s) }}</div>
                  <div class="text-muted small">{{ s.email || '' }}</div>
                </div>
              </div>
            </td>
            <td>
              <span v-if="s.gender" :class="['badge', s.gender === 'male' ? 'bg-info text-dark' : 'bg-pink']">
                {{ capitalize(s.gender) }}
              </span>
              <span v-else class="text-muted">—</span>
            </td>
            <td class="small">{{ s.dob || '—' }}</td>
            <td class="small">{{ s.phone || '—' }}</td>
            <td class="small text-truncate" style="max-width:120px" :title="s.address">{{ s.address || '—' }}</td>
            <td><span class="badge bg-primary">{{ data.className(s.class_id) || '—' }}</span></td>
            <td><span class="badge bg-secondary">{{ data.sectionName(s.section_id) || '—' }}</span></td>
            <td class="small">{{ s.parent_name || '—' }}</td>
            <td class="small">{{ s.parent_phone || '—' }}</td>
            <td>
              <div class="d-flex align-items-center gap-1">
                <div class="progress" style="width:60px;height:8px;">
                  <div class="progress-bar" :class="attBg(data.attendanceRateForStudent(s.id))" :style="`width:${data.attendanceRateForStudent(s.id)}%`"></div>
                </div>
                <span class="small">{{ data.attendanceRateForStudent(s.id) }}%</span>
              </div>
            </td>
            <td v-if="can('canManageStudents')">
              <router-link :to="`/students/edit/${s.id}`" class="btn btn-sm btn-warning me-1" title="Edit">
                <i class="fas fa-edit"></i>
              </router-link>
              <button class="btn btn-sm btn-danger" @click="remove(s.id)" title="Delete">
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="text-muted small mt-2">Showing {{ filtered.length }} of {{ students.length }} students</div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'
import { useAuth } from '../../stores/authStore.js'
import { apiErrorMessage } from '../../services/api.js'

const data = useDataStore()
const auth = useAuth()
const loading = ref(false)
const error = ref('')
const search = ref('')
const filterClass = ref('')
const filterSection = ref('')
const filterGender = ref('')

const can = (p) => auth.can(p)
const students = computed(() => data.students.value)
const classes = computed(() => data.classes.value)
const filteredSections = computed(() =>
  !filterClass.value ? data.sections.value
    : data.sections.value.filter(s => Number(s.class_id) === Number(filterClass.value))
)
const filtered = computed(() =>
  students.value.filter(s => {
    const name = fullName(s).toLowerCase()
    const q = search.value.toLowerCase()
    return (!q || name.includes(q) || (s.phone || '').includes(q))
      && (!filterClass.value || Number(s.class_id) === Number(filterClass.value))
      && (!filterSection.value || Number(s.section_id) === Number(filterSection.value))
      && (!filterGender.value || s.gender === filterGender.value)
  })
)

const fullName = (s) => [s.firstname, s.lastname].filter(Boolean).join(' ') || s.name || s.email || ''
const initials = (s) => fullName(s).split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'S'
const capitalize = (v) => v ? v.charAt(0).toUpperCase() + v.slice(1) : ''
const attBg = (r) => r >= 75 ? 'bg-success' : r >= 50 ? 'bg-warning' : 'bg-danger'

const fetchAll = async () => {
  loading.value = true
  error.value = ''
  try {
    await Promise.all([data.fetchStudents(), data.fetchClasses(), data.fetchSections(), data.fetchAttendance()])
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load students.')
  } finally { loading.value = false }
}

const remove = async (id) => {
  if (!confirm('Delete this student? This cannot be undone.')) return
  try { await data.deleteStudent(id) }
  catch (err) { error.value = apiErrorMessage(err, 'Unable to delete student.') }
}

onMounted(fetchAll)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: .75rem; margin: 0; }
.filter-card { border: none; border-radius: 8px; }
.table { background: white; border-radius: 8px; font-size: .875rem; }
.table thead { background: #003366; color: white; }
.table thead th { border: none; white-space: nowrap; font-size: .78rem; font-weight: 600; }
.table tbody td { vertical-align: middle; }
.avatar-sm {
  width: 32px; height: 32px; border-radius: 50%; background: #003366;
  color: white; font-size: .65rem; font-weight: 700;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.bg-pink { background: #e83e8c !important; color: white; }
</style>
