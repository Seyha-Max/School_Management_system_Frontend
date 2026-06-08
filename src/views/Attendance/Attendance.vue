<template>
  <div>
    <h1 class="page-title"><i class="fas fa-clipboard-check"></i> Mark Attendance</h1>
    
    <div class="card shadow-sm" style="border: none; max-width: 800px;">
      <div class="card-header" style="background: #003366; color: white;">Daily Attendance</div>
      <div class="card-body">
        <form @submit.prevent="saveAttendance">
          <div class="row mb-3">
            <div class="col-md-6">
              <label class="form-label">Class *</label>
                <select v-model="selectedClass" class="form-select" required @change="filterStudents">
                <option value="">Select Class</option>
                <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.class_name || cls.name }}</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Date *</label>
              <input v-model="attendanceDate" type="date" class="form-control" required>
            </div>
          </div>

          <div v-if="classStudents.length > 0" class="attendance-list">
            <h5 class="mb-3">Mark Attendance:</h5>
            <div v-for="student in classStudents" :key="student.id" class="attendance-item mb-2">
              <div class="form-check d-flex align-items-center">
                <input 
                  type="checkbox" 
                  :id="`student-${student.id}`" 
                  class="form-check-input me-2"
                  @change="togglePresent(student.id)"
                >
                <label :for="`student-${student.id}`" class="form-check-label">
                  {{ data.studentName(student) }}
                  <span v-if="student.rollNo"> ({{ student.rollNo }})</span>
                </label>
              </div>
            </div>
          </div>

          <button type="submit" class="btn btn-primary mt-3" v-if="classStudents.length > 0">
            <i class="fas fa-save me-2"></i>Save Attendance
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const data = useDataStore()

const selectedClass = ref('')
const attendanceDate = ref(new Date().toISOString().split('T')[0])
const presentStudents = ref([])
const saving = ref(false)
const error = ref('')

const classes = computed(() => data.classes.value)
const classStudents = computed(() => {
  if (!selectedClass.value) return []
  return data.students.value.filter(
    (s) => String(s.class_id) === String(selectedClass.value) || String(s.class) === String(selectedClass.value),
  )
})

onMounted(async () => {
  await Promise.all([data.fetchStudents(), data.fetchClasses(), data.fetchAttendance()]).catch(() => {})
})

const filterStudents = () => {
  presentStudents.value = []
}

const togglePresent = (id) => {
  const index = presentStudents.value.indexOf(id)
  if (index > -1) {
    presentStudents.value.splice(index, 1)
  } else {
    presentStudents.value.push(id)
  }
}

const saveAttendance = async () => {
  if (!selectedClass.value) return alert('Please select a class')

  saving.value = true
  error.value = ''

  try {
    const promises = classStudents.value.map(async (student) => {
      const existing = data.attendance.value.find(
        (a) => String(a.student_id) === String(student.id) && String(a.date) === String(attendanceDate.value),
      )

      const payload = {
        student_id: student.id,
        class_id: selectedClass.value,
        date: attendanceDate.value,
        status: presentStudents.value.includes(student.id) ? 'present' : 'absent',
      }

      if (existing && existing.id) {
        return data.updateAttendance(existing.id, { ...existing, ...payload })
      }

      return data.addAttendance(payload)
    })

    await Promise.all(promises)
    await data.fetchAttendance()
    alert('Attendance saved.')
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to save attendance.')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
.form-label { color: #003366; font-weight: 600; }
.attendance-item { padding: 0.75rem; background: #F8F9FA; border-radius: 6px; }
</style>
