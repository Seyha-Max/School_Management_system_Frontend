<template>
  <div>
    <h1 class="page-title">
      <i class="fas fa-user-edit"></i>
      Edit Student
    </h1>

    <div v-if="loading" class="alert alert-info">Loading student...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-if="student" class="card shadow-sm form-card">
      <div class="card-header">
        Student Information
      </div>
      <div class="card-body">
        <form @submit.prevent="submitStudent">
          <div class="mb-3">
            <label class="form-label">Linked User *</label>
            <select v-model="form.user_id" class="form-select" required>
              <option value="">Select user</option>
              <option v-for="user in users" :key="user.id" :value="user.id">
                {{ user.name }} - {{ user.email }}
              </option>
            </select>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Firstname *</label>
              <input v-model="form.firstname" type="text" class="form-control" required>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Lastname *</label>
              <input v-model="form.lastname" type="text" class="form-control" required>
            </div>
          </div>

          <div class="row">
            <div class="col-md-4 mb-3">
              <label class="form-label">Gender *</label>
              <select v-model="form.gender" class="form-select" required>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label">Date of Birth *</label>
              <input v-model="form.dob" type="date" class="form-control" required>
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label">Phone *</label>
              <input v-model="form.phone" type="tel" class="form-control" required>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Address *</label>
            <input v-model="form.address" type="text" class="form-control" maxlength="50" required>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Class *</label>
              <select v-model="form.class_id" class="form-select" required>
                <option value="">Select class</option>
                <option v-for="cls in classes" :key="cls.id" :value="cls.id">
                  {{ cls.class_name }}
                </option>
              </select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Section *</label>
              <select v-model="form.section_id" class="form-select" required>
                <option value="">Select section</option>
                <option v-for="section in filteredSections" :key="section.id" :value="section.id">
                  {{ section.section_name }}
                </option>
              </select>
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Parent Name *</label>
              <input v-model="form.parent_name" type="text" class="form-control" required>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Parent Phone *</label>
              <input v-model="form.parent_phone" type="tel" class="form-control" required>
            </div>
          </div>

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-save me-2"></i>
              Update Student
            </button>
            <router-link to="/students" class="btn btn-secondary">
              Cancel
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const route = useRoute()
const router = useRouter()
const data = useDataStore()

const loading = ref(false)
const saving = ref(false)
const error = ref('')
const student = ref(null)

const form = reactive({
  user_id: '',
  firstname: '',
  lastname: '',
  gender: '',
  dob: '',
  phone: '',
  address: '',
  class_id: '',
  section_id: '',
  parent_name: '',
  parent_phone: ''
})

const users = computed(() => data.users.value)
const classes = computed(() => data.classes.value)
const sections = computed(() => data.sections.value)

const filteredSections = computed(() => {
  if (!form.class_id) return sections.value

  return sections.value.filter(
    (section) => Number(section.class_id) === Number(form.class_id)
  )
})

watch(
  () => form.class_id,
  () => {
    if (
      form.section_id &&
      !filteredSections.value.some((section) => Number(section.id) === Number(form.section_id))
    ) {
      form.section_id = ''
    }
  }
)

const fillForm = (item) => {
  Object.keys(form).forEach((key) => {
    form[key] = item[key] ?? ''
  })
}

const loadStudent = async () => {
  loading.value = true
  error.value = ''

  try {
    await Promise.all([
      data.fetchStudents(),
      data.fetchUsers(),
      data.fetchClasses(),
      data.fetchSections()
    ])

    student.value = data.findStudent(route.params.id)

    if (!student.value) {
      error.value = 'Student was not found.'
      return
    }

    fillForm(student.value)
  } catch (loadError) {
    error.value = apiErrorMessage(loadError, 'Unable to load student.')
  } finally {
    loading.value = false
  }
}

const submitStudent = async () => {
  saving.value = true
  error.value = ''

  try {
    await data.updateStudent(route.params.id, { ...form })
    router.push('/students')
  } catch (submitError) {
    error.value = apiErrorMessage(submitError, 'Unable to update student.')
  } finally {
    saving.value = false
  }
}

onMounted(loadStudent)
</script>

<style scoped>
.page-title {
  color: #003366;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.form-card {
  border: none;
  border-radius: 8px;
  max-width: 920px;
}

.card-header {
  background: #003366;
  color: white;
}

.form-label {
  color: #003366;
  font-weight: 600;
}
</style>
