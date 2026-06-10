<template>
  <div>
    <h1 class="page-title"><i class="fas fa-edit"></i> Edit Subject</h1>
    <div v-if="loading" class="alert alert-info">Loading subject...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <div v-if="subjectItem" class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">Subject Information</div>
      <div class="card-body">
        <form @submit.prevent="updateSubject">
          <div class="mb-3">
            <label class="form-label">Subject Name *</label>
            <input v-model="form.subject_name" type="text" class="form-control" required />
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-save me-2"></i>Update Subject
            </button>
            <router-link to="/subjects" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const route = useRoute()
const router = useRouter()
const data = useDataStore()
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const subjectItem = ref(null)
const form = reactive({ subject_name: '' })

const load = async () => {
  loading.value = true
  try {
    await data.fetchSubjects()
    const id = parseInt(route.params.id)
    subjectItem.value = data.subjects.value.find(s => s.id === id)
    if (!subjectItem.value) { error.value = 'Subject not found.'; return }
    form.subject_name = subjectItem.value.subject_name || ''
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load subject.')
  } finally {
    loading.value = false
  }
}

const updateSubject = async () => {
  saving.value = true
  error.value = ''
  try {
    await data.updateSubject(route.params.id, { ...form })
    router.push('/subjects')
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to update subject.')
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
