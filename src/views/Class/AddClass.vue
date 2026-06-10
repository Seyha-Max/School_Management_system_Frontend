<template>
  <div>
    <h1 class="page-title"><i class="fas fa-plus"></i> Add New Class</h1>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <div class="card shadow-sm" style="border: none; max-width: 600px;">
      <div class="card-header" style="background: #003366; color: white;">Class Information</div>
      <div class="card-body">
        <form @submit.prevent="addClass">
          <div class="mb-3">
            <label class="form-label">Class Name *</label>
            <input v-model="form.class_name" type="text" class="form-control" placeholder="e.g., Class X" required />
          </div>
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-save me-2"></i>Add Class
            </button>
            <router-link to="/classes" class="btn btn-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDataStore } from '../../stores/dataStore.js'
import { apiErrorMessage } from '../../services/api.js'

const router = useRouter()
const data = useDataStore()
const saving = ref(false)
const error = ref('')
const form = reactive({ class_name: '' })

const addClass = async () => {
  saving.value = true
  error.value = ''
  try {
    await data.addClass({ ...form })
    router.push('/classes')
  } catch (err) {
    error.value = apiErrorMessage(err, 'Unable to add class.')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
.form-label { color: #003366; font-weight: 600; }
</style>
