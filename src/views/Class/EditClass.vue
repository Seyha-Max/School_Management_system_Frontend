<template>
  <div>
    <h1 class="page-title"><i class="fas fa-edit"></i> Edit Class</h1>
    <div v-if="loading" class="alert alert-info">Loading class...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <div v-if="classItem" class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">Class Information</div>
      <div class="card-body">
        <form @submit.prevent="updateClass">
          <div class="mb-3">
            <label class="form-label">Class Name *</label>
            <input v-model="form.class_name" type="text" class="form-control" required />
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-save me-2"></i>Update Class
            </button>
            <router-link to="/classes" class="btn btn-secondary">Cancel</router-link>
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
const classItem = ref(null)
const form = reactive({ class_name: '' })

const load = async () => {
  loading.value = true
  try {
    await data.fetchClasses()
    const id = parseInt(route.params.id)
    classItem.value = data.classes.value.find(c => c.id === id)
    if (!classItem.value) { error.value = 'Class not found.'; return }
    form.class_name = classItem.value.class_name || ''
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to load class.')
  } finally {
    loading.value = false
  }
}

const updateClass = async () => {
  saving.value = true
  error.value = ''
  try {
    await data.updateClass(route.params.id, { ...form })
    router.push('/classes')
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to update class.')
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
