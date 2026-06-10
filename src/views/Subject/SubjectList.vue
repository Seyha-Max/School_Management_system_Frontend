<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-book"></i> Subjects</h1>
      <router-link v-if="can('canManageSubjects')" to="/subjects/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Subject
      </router-link>
    </div>

    <div class="card shadow-sm mb-3 filter-card">
      <div class="card-body py-2">
        <input v-model="search" type="text" class="form-control form-control-sm"
          placeholder="Search subject name…" style="max-width:300px" />
      </div>
    </div>

    <div v-if="loading" class="alert alert-info"><i class="fas fa-spinner fa-spin me-2"></i>Loading…</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="table-responsive">
      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Subject Name</th>
            <th>Teachers</th>
            <th>Classes</th>
            <th>Created At</th>
            <th v-if="can('canManageSubjects')">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filtered.length === 0 && !loading">
            <td :colspan="can('canManageSubjects') ? 6 : 5" class="text-center py-4 text-muted">No subjects found</td>
          </tr>
          <tr v-for="sub in filtered" :key="sub.id">
            <td class="text-muted small">{{ sub.id }}</td>
            <td>
              <span class="subject-chip"><i class="fas fa-book-open me-1"></i>{{ sub.subject_name }}</span>
            </td>
            <td>
              <div v-if="teachersOf(sub.id).length" class="d-flex flex-wrap gap-1">
                <span v-for="t in teachersOf(sub.id)" :key="t" class="badge bg-success">{{ t }}</span>
              </div>
              <span v-else class="text-muted small">Not assigned</span>
            </td>
            <td>
              <div v-if="classesOf(sub.id).length" class="d-flex flex-wrap gap-1">
                <span v-for="c in classesOf(sub.id)" :key="c" class="badge bg-primary">{{ c }}</span>
              </div>
              <span v-else class="text-muted small">Not assigned</span>
            </td>
            <td class="small text-muted">{{ formatDate(sub.created_at) }}</td>
            <td v-if="can('canManageSubjects')">
              <router-link :to="`/subjects/edit/${sub.id}`" class="btn btn-sm btn-warning me-1">
                <i class="fas fa-edit"></i>
              </router-link>
              <button class="btn btn-sm btn-danger" @click="remove(sub.id)">
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="text-muted small mt-2">Showing {{ filtered.length }} of {{ subjects.length }} subjects</div>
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
const can = (p) => auth.can(p)

const subjects = computed(() => data.subjects.value)
const filtered = computed(() => {
  if (!search.value) return subjects.value
  const q = search.value.toLowerCase()
  return subjects.value.filter(s => (s.subject_name || '').toLowerCase().includes(q))
})

const teachersOf = (sid) => {
  const tids = [...new Set(data.teacherSubjects.value.filter(ts => Number(ts.subject_id) === Number(sid)).map(ts => ts.teacher_id))]
  return tids.map(tid => { const t = data.teachers.value.find(t => Number(t.id) === Number(tid)); return t ? data.teacherName(t) || t.name : null }).filter(Boolean)
}
const classesOf = (sid) => {
  const tids = data.teacherSubjects.value.filter(ts => Number(ts.subject_id) === Number(sid)).map(ts => ts.teacher_id)
  const cids = [...new Set(data.teacherClasses.value.filter(tc => tids.map(Number).includes(Number(tc.teacher_id))).map(tc => tc.class_id))]
  return cids.map(cid => data.className(cid)).filter(Boolean)
}
const formatDate = (d) => d ? new Date(d).toLocaleDateString() : '—'

const fetchAll = async () => {
  loading.value = true
  error.value = ''
  try {
    await Promise.all([data.fetchSubjects(), data.fetchTeachers(), data.fetchTeacherSubjects(), data.fetchTeacherClasses(), data.fetchClasses()])
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load subjects.')
  } finally { loading.value = false }
}

const remove = async (id) => {
  if (!confirm('Delete this subject?')) return
  try { await data.deleteSubject(id) }
  catch (err) { error.value = apiErrorMessage(err, 'Unable to delete subject.') }
}

onMounted(fetchAll)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: .75rem; margin: 0; }
.filter-card { border: none; border-radius: 8px; }
.table { background: white; border-radius: 8px; font-size: .875rem; }
.table thead { background: #003366; color: white; }
.table thead th { border: none; white-space: nowrap; font-size: .78rem; font-weight: 600; }
.subject-chip {
  display: inline-flex; align-items: center;
  background: #f0f4ff; color: #4a2c8c;
  padding: .2rem .65rem; border-radius: 20px;
  font-weight: 700; font-size: .85rem;
}
</style>
