<template>
  <div>
    <h1 class="page-title">Mark Entry</h1>
    <div class="card shadow-sm" style="border: none;">
      <div class="card-header" style="background: #003366; color: white;">Enter Marks for Students</div>
      <div class="card-body">
        <div class="mb-3">
          <label class="form-label">Select Class</label>
          <select v-model="selectedClass" class="form-select">
            <option value="">Select Class</option>
            <option v-for="cls in classes" :key="cls.id" :value="cls.name">{{ cls.name }}</option>
          </select>
        </div>

        <div v-if="classStudents.length > 0" class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Marks (out of 100)</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="student in classStudents" :key="student.id">
                <td>{{ student.rollNo }}</td>
                <td>{{ student.name }}</td>
                <td>
                  <input v-model.number="marks[student.id]" type="number" class="form-control form-control-sm" min="0" max="100" placeholder="Enter marks">
                </td>
                <td><span class="badge bg-secondary">-</span></td>
              </tr>
            </tbody>
          </table>
          <button type="button" class="btn btn-primary" @click="submitMarks">Submit Marks</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const route = useRoute()
const router = useRouter()
const data = useDataStore()

const examId = ref(route.params.id || '')
const selectedClass = ref('')
const marks = ref({})

const classes = computed(() => data.classes.value)
const classStudents = computed(() => {
  if (!selectedClass.value) return []
  return data.students.value.filter(
    (s) => String(s.class_id) === String(selectedClass.value) || String(s.class) === String(selectedClass.value),
  )
})

onMounted(async () => {
  await Promise.all([data.fetchStudents(), data.fetchClasses(), data.fetchResults(), data.fetchExams()]).catch(() => {})

  // prefill marks for this exam
  const existingResults = data.results.value.filter((r) => String(r.exam_id) === String(examId.value))
  existingResults.forEach((r) => {
    marks.value[String(r.student_id)] = r.marks ?? r.mark ?? r.score ?? 0
  })
})

const submitMarks = async () => {
  try {
    const promises = classStudents.value.map(async (student) => {
      const m = marks.value[String(student.id)]
      if (m == null) return

      const existing = data.results.value.find(
        (r) => String(r.exam_id) === String(examId.value) && String(r.student_id) === String(student.id),
      )

      const payload = {
        student_id: student.id,
        exam_id: examId.value,
        marks: Number(m),
      }

      if (existing && existing.id) {
        return data.updateResult(existing.id, { ...existing, ...payload })
      }

      return data.addResult(payload)
    })

    await Promise.all(promises)
    await data.fetchResults()
    alert('Marks saved.')
    router.push('/exams')
  } catch (err) {
    alert(apiErrorMessage(err, 'Unable to save marks.'))
  }
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
</style>
