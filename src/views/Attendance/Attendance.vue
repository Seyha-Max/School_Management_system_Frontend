<template>
  <div>
    <h1 class="page-title"><i class="fas fa-calendar-check"></i> Mark Attendance</h1>

    <div class="card shadow-sm mb-4" style="border: none;">
      <div class="card-body">
        <div class="row g-3 align-items-end">
          <div class="col-md-4">
            <label class="form-label">Class *</label>
            <select v-model="filter.class_id" class="form-select" @change="filter.section_id = ''">
              <option value="">Select class</option>
              <option v-for="cls in classes" :key="cls.id" :value="cls.id">
                {{ cls.class_name }}
              </option>
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label">Section *</label>
            <select v-model="filter.section_id" class="form-select">
              <option value="">Select section</option>
              <option v-for="sec in filteredSections" :key="sec.id" :value="sec.id">
                {{ sec.section_name }}
              </option>
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label">Date *</label>
            <input v-model="filter.date" type="date" class="form-control" :max="today" />
          </div>
          <div class="col-12">
            <button class="btn btn-primary" @click="loadStudents" :disabled="!filter.class_id || !filter.section_id">
              <i class="fas fa-search me-2"></i>Load Students
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="loadingStudents" class="alert alert-info">Loading students...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-if="filteredStudents.length > 0" class="card shadow-sm" style="border: none;">
      <div class="card-header" style="background: #003366; color: white;">
        Student Attendance — {{ filter.date }}
      </div>
      <div class="card-body p-0">
        <table class="table table-hover mb-0">
          <thead>
            <tr>
              <th>Student</th>
              <th>Status</th>
              <th>Remark</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in filteredStudents" :key="s.id">
              <td>{{ fullName(s) }}</td>
              <td>
                <select v-model="attendanceMap[s.id].status" class="form-select form-select-sm" style="width: 140px;">
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                </select>
              </td>
              <td>
                <input v-model="attendanceMap[s.id].remark" type="text" class="form-control form-control-sm" placeholder="Optional remark" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="card-footer d-flex gap-2">
        <button class="btn btn-success" @click="submitAttendance" :disabled="saving">
          <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="fas fa-save me-2"></i>Save Attendance
        </button>
      </div>
    </div>

    <div v-if="saved" class="alert alert-success mt-3">
      <i class="fas fa-check-circle me-2"></i>Attendance saved successfully!
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const data = useDataStore()
const loadingStudents = ref(false)
const saving = ref(false)
const error = ref('')
const saved = ref(false)
const filteredStudents = ref([])
const attendanceMap = reactive({})

const today = new Date().toISOString().split('T')[0]
const filter = reactive({ class_id: '', section_id: '', date: today })

const classes = computed(() => data.classes.value)
const sections = computed(() => data.sections.value)
const filteredSections = computed(() => {
  if (!filter.class_id) return sections.value
  return sections.value.filter(s => Number(s.class_id) === Number(filter.class_id))
})

const fullName = (s) =>
  [s.firstname, s.lastname].filter(Boolean).join(' ') || s.name || s.email || ''

const loadStudents = async () => {
  loadingStudents.value = true
  error.value = ''
  saved.value = false
  try {
    await data.fetchStudents()
    filteredStudents.value = data.students.value.filter(
      s => Number(s.class_id) === Number(filter.class_id) &&
           Number(s.section_id) === Number(filter.section_id)
    )
    filteredStudents.value.forEach(s => {
      attendanceMap[s.id] = { status: 'present', remark: '' }
    })
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load students.')
  } finally {
    loadingStudents.value = false
  }
}

const submitAttendance = async () => {
  saving.value = true
  error.value = ''
  saved.value = false
  try {
    const records = filteredStudents.value.map(s => ({
      student_id: s.id,
      class_id: filter.class_id,
      section_id: filter.section_id,
      date: filter.date,
      status: attendanceMap[s.id].status,
      remark: attendanceMap[s.id].remark
    }))
    await Promise.all(records.map(r => data.addAttendance(r)))
    saved.value = true
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to save attendance.')
  } finally {
    saving.value = false
  }
}

onMounted(() => Promise.all([data.fetchClasses(), data.fetchSections()]))
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem; }
.form-label { color: #003366; font-weight: 600; }
.table thead { background: #003366; color: white; }
.table thead th { border: none; }
.table tbody tr:hover { background-color: #f8f9fa; }
</style>
