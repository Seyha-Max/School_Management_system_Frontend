<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-building"></i> Classes</h1>
      <router-link v-if="can('canAddClass')" to="/classes/add" class="btn btn-primary">
        <i class="fas fa-plus me-2"></i>Add Class
      </router-link>
    </div>

    <div v-if="loading" class="alert alert-info"><i class="fas fa-spinner fa-spin me-2"></i>Loading…</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="table-responsive">
      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Class Name</th>
            <th>Sections</th>
            <th>Students</th>
            <th>Teachers</th>
            <th>Subjects</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="classes.length === 0 && !loading">
            <td colspan="8" class="text-center py-4 text-muted">No classes found</td>
          </tr>
          <tr v-for="cls in classes" :key="cls.id">
            <td class="text-muted small">{{ cls.id }}</td>
            <td>
              <span class="class-chip">
                <i class="fas fa-building me-1"></i>{{ cls.class_name }}
              </span>
            </td>
            <td>
              <div v-if="sectionsOf(cls.id).length" class="d-flex flex-wrap gap-1">
                <span v-for="sec in sectionsOf(cls.id)" :key="sec.id" class="badge bg-secondary">{{ sec.section_name }}</span>
              </div>
              <span v-else class="text-muted small">No sections</span>
            </td>
            <td><span class="badge bg-primary">{{ studentCount(cls.id) }}</span></td>
            <td>
              <div v-if="teachersOf(cls.id).length" class="d-flex flex-wrap gap-1">
                <span v-for="t in teachersOf(cls.id)" :key="t" class="badge bg-success">{{ t }}</span>
              </div>
              <span v-else class="text-muted small">—</span>
            </td>
            <td>
              <div v-if="subjectsOf(cls.id).length" class="d-flex flex-wrap gap-1">
                <span v-for="s in subjectsOf(cls.id)" :key="s" class="badge" style="background:#6f42c1">{{ s }}</span>
              </div>
              <span v-else class="text-muted small">—</span>
            </td>
            <td class="small text-muted">{{ formatDate(cls.created_at) }}</td>
            <td>
              <!-- Teacher sees QR + Members; Admin sees Edit + Delete too -->
              <button class="btn btn-sm btn-info me-1" @click="openMembers(cls)" title="Members &amp; QR Code">
                <i class="fas fa-qrcode"></i>
              </button>
              <template v-if="can('canEditClass')">
                <router-link :to="`/classes/edit/${cls.id}`" class="btn btn-sm btn-warning me-1" title="Edit">
                  <i class="fas fa-edit"></i>
                </router-link>
              </template>
              <template v-if="can('canDeleteClass')">
                <button class="btn btn-sm btn-danger" @click="remove(cls.id)" title="Delete">
                  <i class="fas fa-trash"></i>
                </button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Members / QR Modal -->
    <div v-if="modal.show" class="modal-overlay" @click.self="modal.show = false">
      <div class="modal-box">
        <div class="modal-head">
          <span><i class="fas fa-building me-2"></i>{{ modal.cls?.class_name }} — Members &amp; QR</span>
          <button class="btn-close-x" @click="modal.show = false"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body-inner">
          <div class="row g-3">
            <!-- QR Code -->
            <div class="col-md-5 text-center">
              <p class="fw-bold text-dark mb-2">Scan to Join Class</p>
              <img :src="qrUrl(modal.cls)" alt="QR Code" class="qr-img" />
              <div class="text-muted small mt-2">Class ID: <strong>{{ modal.cls?.id }}</strong></div>
              <div class="text-muted small">{{ modal.cls?.class_name }}</div>
            </div>

            <!-- Students list + add -->
            <div class="col-md-7">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <strong class="small">Students ({{ classStudents.length }})</strong>
                <button v-if="can('canManageStudents')" class="btn btn-sm btn-primary" @click="modal.addMode = !modal.addMode">
                  <i class="fas fa-user-plus me-1"></i>Add
                </button>
              </div>

              <!-- Add student picker -->
              <div v-if="modal.addMode && can('canManageStudents')" class="add-student-box mb-2">
                <select v-model="modal.selectedUserId" class="form-select form-select-sm mb-1">
                  <option value="">-- Select student from users --</option>
                  <option v-for="u in availableUsers" :key="u.id" :value="u.id">
                    {{ u.name || u.email }}
                  </option>
                </select>
                <button class="btn btn-success btn-sm w-100" @click="addStudentFromUser" :disabled="!modal.selectedUserId || modal.saving">
                  <i class="fas fa-plus me-1"></i>{{ modal.saving ? 'Adding…' : 'Add to Class' }}
                </button>
                <div v-if="modal.addError" class="text-danger small mt-1">{{ modal.addError }}</div>
              </div>

              <div class="student-list">
                <div v-if="classStudents.length === 0" class="text-muted small py-2">No students in this class yet.</div>
                <div v-for="s in classStudents" :key="s.id" class="student-row">
                  <span class="avatar-xs">{{ initials(s) }}</span>
                  <div class="flex-grow-1">
                    <div class="fw-semibold small">{{ fullName(s) }}</div>
                    <div class="text-muted" style="font-size:.72rem">{{ data.sectionName(s.section_id) || 'No section' }}</div>
                  </div>
                  <span :class="['badge', data.attendanceRateForStudent(s.id) >= 75 ? 'bg-success' : 'bg-warning text-dark']">
                    {{ data.attendanceRateForStudent(s.id) }}%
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
import { computed, onMounted, reactive, ref } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'
import { useAuth } from '../../stores/authStore.js'
import { apiErrorMessage } from '../../services/api.js'

const data = useDataStore()
const auth = useAuth()
const loading = ref(false)
const error = ref('')
const can = (p) => auth.can(p)

const modal = reactive({
  show: false,
  cls: null,
  addMode: false,
  selectedUserId: '',
  saving: false,
  addError: ''
})

const classes = computed(() => data.classes.value)

const sectionsOf = (cid) => data.sections.value.filter(s => Number(s.class_id) === Number(cid))
const studentCount = (cid) => data.students.value.filter(s => Number(s.class_id) === Number(cid)).length
const teachersOf = (cid) => {
  const tids = [...new Set(data.teacherClasses.value.filter(tc => Number(tc.class_id) === Number(cid)).map(tc => tc.teacher_id))]
  return tids.map(tid => {
    const t = data.teachers.value.find(t => Number(t.id) === Number(tid))
    return t ? data.teacherName(t) || t.name : null
  }).filter(Boolean)
}
const subjectsOf = (cid) => {
  const tids = data.teacherClasses.value.filter(tc => Number(tc.class_id) === Number(cid)).map(tc => tc.teacher_id)
  const sids = [...new Set(data.teacherSubjects.value.filter(ts => tids.map(Number).includes(Number(ts.teacher_id))).map(ts => ts.subject_id))]
  return sids.map(sid => { const s = data.subjects.value.find(s => Number(s.id) === Number(sid)); return s?.subject_name || s?.name || null }).filter(Boolean)
}
const formatDate = (d) => d ? new Date(d).toLocaleDateString() : '—'

const classStudents = computed(() => {
  if (!modal.cls) return []
  return data.students.value.filter(s => Number(s.class_id) === Number(modal.cls.id))
})

const availableUsers = computed(() => {
  const studentUserIds = new Set(data.students.value.map(s => s.user_id).filter(Boolean).map(Number))
  return data.users.value.filter(u => !studentUserIds.has(Number(u.id)))
})

const fullName = (s) => [s.firstname, s.lastname].filter(Boolean).join(' ') || s.name || s.email || ''
const initials = (s) => fullName(s).split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'S'

const qrUrl = (cls) => {
  if (!cls) return ''
  const data = encodeURIComponent(`class_id:${cls.id}|name:${cls.class_name}`)
  return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${data}&bgcolor=ffffff&color=003366`
}

const openMembers = (cls) => {
  modal.cls = cls
  modal.show = true
  modal.addMode = false
  modal.selectedUserId = ''
  modal.addError = ''
}

const addStudentFromUser = async () => {
  if (!modal.selectedUserId || !modal.cls) return
  modal.saving = true
  modal.addError = ''
  try {
    const user = data.users.value.find(u => Number(u.id) === Number(modal.selectedUserId))
    await data.addStudent({
      user_id: modal.selectedUserId,
      class_id: modal.cls.id,
      firstname: user?.name?.split(' ')[0] || user?.email,
      lastname: user?.name?.split(' ').slice(1).join(' ') || '',
      email: user?.email
    })
    modal.selectedUserId = ''
    modal.addMode = false
  } catch (err) {
    modal.addError = apiErrorMessage(err, 'Unable to add student.')
  } finally { modal.saving = false }
}

const fetchAll = async () => {
  loading.value = true
  error.value = ''
  try {
    await Promise.all([
      data.fetchClasses(), data.fetchSections(), data.fetchStudents(),
      data.fetchTeachers(), data.fetchTeacherClasses(), data.fetchTeacherSubjects(),
      data.fetchSubjects(), data.fetchUsers()
    ])
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load classes.')
  } finally { loading.value = false }
}

const remove = async (id) => {
  if (!confirm('Delete this class?')) return
  try { await data.deleteClass(id) }
  catch (err) { error.value = apiErrorMessage(err, 'Unable to delete class.') }
}

onMounted(fetchAll)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: .75rem; margin: 0; }
.table { background: white; border-radius: 8px; font-size: .875rem; }
.table thead { background: #003366; color: white; }
.table thead th { border: none; white-space: nowrap; font-size: .78rem; font-weight: 600; }
.class-chip {
  display: inline-flex; align-items: center;
  background: #e8f0fe; color: #003366;
  padding: .2rem .65rem; border-radius: 20px;
  font-weight: 700; font-size: .85rem;
}

/* Modal */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.5);
  z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 1rem;
}
.modal-box {
  background: white; border-radius: 12px; width: 100%; max-width: 700px;
  box-shadow: 0 20px 60px rgba(0,0,0,.3); overflow: hidden;
}
.modal-head {
  background: #003366; color: white; padding: .85rem 1.25rem;
  display: flex; align-items: center; justify-content: space-between;
  font-weight: 700; font-size: .95rem;
}
.btn-close-x { background: none; border: none; color: white; cursor: pointer; font-size: 1rem; padding: 0; }
.modal-body-inner { padding: 1.25rem; max-height: 70vh; overflow-y: auto; }
.qr-img { width: 180px; height: 180px; border: 2px solid #e0e8f0; border-radius: 8px; }

.student-list { max-height: 260px; overflow-y: auto; }
.student-row {
  display: flex; align-items: center; gap: .5rem;
  padding: .4rem .5rem; border-radius: 6px; border-bottom: 1px solid #f0f0f0;
}
.student-row:hover { background: #f8f9fa; }
.avatar-xs {
  width: 28px; height: 28px; border-radius: 50%; background: #003366;
  color: white; font-size: .58rem; font-weight: 700; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
.add-student-box {
  background: #f0f4ff; border-radius: 6px; padding: .6rem;
}
</style>
