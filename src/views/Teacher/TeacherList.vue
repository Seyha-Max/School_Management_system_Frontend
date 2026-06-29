<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-chalkboard-teacher"></i> Teachers</h1>
      <router-link to="/teachers/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Teacher
      </router-link>
    </div>

    <div class="card shadow-sm mb-3 filter-card">
      <div class="card-body py-2">
        <div class="row g-2">
          <div class="col-md-4">
            <input v-model="search" type="text" class="form-control form-control-sm" placeholder="Search name, email…" />
          </div>
          <div class="col-md-4">
            <select v-model="filterGender" class="form-select form-select-sm">
              <option value="">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="alert alert-info"><i class="fas fa-spinner fa-spin me-2"></i>Loading…</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="table-responsive">
      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Teacher</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>Address</th>
            <th>Assigned Classes</th>
            <th>Assigned Subjects</th>
            <th>Attendance</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filtered.length === 0 && !loading">
            <td colspan="11" class="text-center py-4 text-muted">No teachers found</td>
          </tr>
          <tr v-for="t in filtered" :key="t.id">
            <td class="text-muted small">{{ t.id }}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <div class="avatar-sm">{{ initials(t) }}</div>
                <div class="fw-semibold">{{ data.teacherName(t) || t.name }}</div>
              </div>
            </td>
            <td class="small">{{ t.user?.email ?? t.email ?? '—' }}</td>
            <td class="small">{{ t.phone || '—' }}</td>
            <td>
              <span v-if="t.gender" :class="['badge', t.gender==='male' ? 'bg-info text-dark' : 'bg-pink']">
                {{ capitalize(t.gender) }}
              </span>
              <span v-else class="text-muted">—</span>
            </td>
            <td class="small">{{ t.dob || '—' }}</td>
            <td class="small text-truncate" style="max-width:100px" :title="t.address">{{ t.address || '—' }}</td>
            <td>
              <div v-if="teacherClasses(t.id).length" class="d-flex flex-wrap gap-1">
                <span v-for="cls in teacherClasses(t.id)" :key="cls" class="badge bg-primary">{{ cls }}</span>
              </div>
              <span v-else class="text-muted small">—</span>
            </td>
            <td>
              <div v-if="teacherSubjects(t.id).length" class="d-flex flex-wrap gap-1">
                <span v-for="sub in teacherSubjects(t.id)" :key="sub" class="badge bg-success">{{ sub }}</span>
              </div>
              <span v-else class="text-muted small">—</span>
            </td>
            <td>
              <div class="d-flex align-items-center gap-1">
                <div class="progress" style="width:55px;height:8px;">
                  <div class="progress-bar" :class="attBg(attRate(t.id))" :style="`width:${attRate(t.id)}%`"></div>
                </div>
                <span class="small">{{ attRate(t.id) }}%</span>
              </div>
            </td>
            <td>
              <router-link :to="`/teachers/edit/${t.id}`" class="btn btn-sm btn-warning me-1" title="Edit">
                <i class="fas fa-edit"></i>
              </router-link>
              <button class="btn btn-sm btn-danger" @click="remove(t.id)" title="Delete">
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="text-muted small mt-2">Showing {{ filtered.length }} of {{ teachers.length }} teachers</div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const data = useDataStore()
const loading = ref(false)
const error = ref('')
const search = ref('')
const filterGender = ref('')

const teachers = computed(() => data.teachers.value)

const filtered = computed(() => {
  return teachers.value.filter(t => {
    const name = (data.teacherName(t) || t.name || t.email || '').toLowerCase()
    const q = search.value.toLowerCase()
    const matchSearch = !q || name.includes(q) || (t.email || '').toLowerCase().includes(q)
    const matchGender = !filterGender.value || t.gender === filterGender.value
    return matchSearch && matchGender
  })
})

const teacherClasses = (tid) => {
  return data.teacherClasses.value
    .filter(tc => Number(tc.teacher_id) === Number(tid))
    .map(tc => data.className(tc.class_id))
    .filter(Boolean)
}

const teacherSubjects = (tid) => {
  return data.teacherSubjects.value
    .filter(ts => Number(ts.teacher_id) === Number(tid))
    .map(ts => {
      const sub = data.subjects.value.find(s => Number(s.id) === Number(ts.subject_id))
      return sub?.subject_name || sub?.name || null
    })
    .filter(Boolean)
}

const initials = (t) => {
  const n = data.teacherName(t) || t.name || t.email || ''
  return n.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'T'
}
const capitalize = (v) => v ? v.charAt(0).toUpperCase() + v.slice(1) : ''
const attRate = (id) => data.attendanceRateForTeacher(id)
const attBg = (r) => r >= 75 ? 'bg-success' : r >= 50 ? 'bg-warning' : 'bg-danger'

const fetchAll = async () => {
  loading.value = true
  error.value = ''
  try {
    await Promise.all([
      data.fetchTeachers(), data.fetchClasses(), data.fetchSubjects(),
      data.fetchTeacherClasses(), data.fetchTeacherSubjects(), data.fetchTeacherAttendance()
    ])
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load teachers.')
  } finally { loading.value = false }
}

const remove = async (id) => {
  if (!confirm('Delete this teacher?')) return
  try { await data.deleteTeacher(id) }
  catch (err) { error.value = apiErrorMessage(err, 'Unable to delete teacher.') }
}

onMounted(fetchAll)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: .75rem; margin: 0; }
.filter-card { border: none; border-radius: 8px; }
.table { background: white; border-radius: 8px; font-size: .875rem; }
.table thead { background: #003366; color: white; }
.table thead th { border: none; white-space: nowrap; font-size: .78rem; font-weight: 600; }
.avatar-sm {
  width: 32px; height: 32px; border-radius: 50%; background: #1a6e3a;
  color: white; font-size: .65rem; font-weight: 700;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.bg-pink { background: #e83e8c !important; color: white; }
</style>
