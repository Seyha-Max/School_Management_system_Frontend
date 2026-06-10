<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-users-cog"></i> Users</h1>
      <router-link to="/register" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add User
      </router-link>
    </div>

    <div class="card shadow-sm mb-3 filter-card">
      <div class="card-body py-2">
        <div class="row g-2">
          <div class="col-md-4">
            <input v-model="search" type="text" class="form-control form-control-sm" placeholder="Search name, email…" />
          </div>
          <div class="col-md-3">
            <select v-model="filterRole" class="form-select form-select-sm">
              <option value="">All Roles</option>
              <option v-for="r in roles" :key="r.id" :value="r.id">{{ r.role_name || r.name }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <select v-model="filterStatus" class="form-select form-select-sm">
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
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
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Linked To</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filtered.length === 0 && !loading">
            <td colspan="8" class="text-center py-4 text-muted">No users found</td>
          </tr>
          <tr v-for="u in filtered" :key="u.id">
            <td class="text-muted small">{{ u.id }}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <div class="avatar-sm">{{ initials(u) }}</div>
                <div class="fw-semibold">{{ u.name || u.email }}</div>
              </div>
            </td>
            <td class="small">{{ u.email }}</td>
            <td>
              <span :class="['badge', roleBadge(roleOf(u))]">
                <i :class="roleIcon(roleOf(u))" class="me-1"></i>
                {{ roleOf(u) }}
              </span>
            </td>
            <td>
              <span :class="['badge', u.status === 'active' ? 'bg-success' : 'bg-secondary']">
                {{ u.status || 'active' }}
              </span>
            </td>
            <td class="small">{{ linkedEntity(u) }}</td>
            <td class="small text-muted">{{ formatDate(u.created_at) }}</td>
            <td>
              <button class="btn btn-sm btn-danger" @click="remove(u.id)" title="Delete">
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="text-muted small mt-2">Showing {{ filtered.length }} of {{ users.length }} users</div>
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
const filterRole = ref('')
const filterStatus = ref('')

const users = computed(() => data.users.value)
const roles = computed(() => data.roles.value)

const filtered = computed(() => {
  return users.value.filter(u => {
    const q = search.value.toLowerCase()
    const matchSearch = !q || (u.name || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q)
    const matchRole = !filterRole.value || Number(u.role_id) === Number(filterRole.value)
    const matchStatus = !filterStatus.value || (u.status || 'active') === filterStatus.value
    return matchSearch && matchRole && matchStatus
  })
})

const roleOf = (u) => {
  const role = roles.value.find(r => Number(r.id) === Number(u.role_id))
  return role?.role_name || role?.name || u.role || '—'
}

const roleBadge = (name) => {
  const n = (name || '').toLowerCase()
  if (n.includes('admin')) return 'bg-danger'
  if (n.includes('teacher')) return 'bg-success'
  if (n.includes('student')) return 'bg-primary'
  return 'bg-secondary'
}

const roleIcon = (name) => {
  const n = (name || '').toLowerCase()
  if (n.includes('admin')) return 'fas fa-user-shield'
  if (n.includes('teacher')) return 'fas fa-chalkboard-teacher'
  if (n.includes('student')) return 'fas fa-user-graduate'
  return 'fas fa-user'
}

const linkedEntity = (u) => {
  const student = data.students.value.find(s => Number(s.user_id) === Number(u.id))
  if (student) return `Student: ${[student.firstname, student.lastname].filter(Boolean).join(' ') || student.name}`
  const teacher = data.teachers.value.find(t => Number(t.user_id) === Number(u.id))
  if (teacher) return `Teacher: ${data.teacherName(teacher) || teacher.name}`
  return '—'
}

const initials = (u) => {
  const n = u.name || u.email || 'U'
  return n.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase()
}
const formatDate = (d) => d ? new Date(d).toLocaleDateString() : '—'

const fetchAll = async () => {
  loading.value = true
  error.value = ''
  try {
    await Promise.all([
      data.fetchUsers(), data.fetchRoles(),
      data.fetchStudents(), data.fetchTeachers()
    ])
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load users.')
  } finally { loading.value = false }
}

const remove = async (id) => {
  if (!confirm('Delete this user? This cannot be undone.')) return
  try { await data.deleteUser(id) }
  catch (err) { error.value = apiErrorMessage(err, 'Unable to delete user.') }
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
  width: 32px; height: 32px; border-radius: 50%; background: #6f42c1;
  color: white; font-size: .65rem; font-weight: 700;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
</style>
