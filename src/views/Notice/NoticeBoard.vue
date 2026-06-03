<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="page-title"><i class="fas fa-bell"></i> Notice Board</h1>
      <router-link to="/notices/create" class="btn btn-primary" v-if="canCreateNotice">
        <i class="fas fa-plus me-2"></i>Create Notice
      </router-link>
    </div>

    <div v-for="notice in notices" :key="notice.id" class="card shadow-sm mb-3" style="border: none;">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h5 class="card-title text-primary">{{ notice.title }}</h5>
            <p class="card-text text-muted">{{ notice.content }}</p>
            <small class="text-muted">
              <i class="fas fa-calendar me-1"></i>
              {{ notice.date }}
              <span class="ms-2">For: <strong>{{ notice.audience }}</strong></span>
            </small>
          </div>
          <span v-if="notice.importance === 'high'" class="badge bg-danger">Urgent</span>
          <span v-else-if="notice.importance === 'medium'" class="badge bg-warning">Important</span>
          <span v-else class="badge bg-info">Info</span>
        </div>
      </div>
    </div>

    <div v-if="notices.length === 0" class="text-center py-5 text-muted">
      <i class="fas fa-inbox" style="font-size: 3rem;"></i>
      <p class="mt-3">No notices available</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '../../stores/authStore.js'
import { useDataStore } from '../../stores/dataStore.js'

const auth = useAuth()
const data = useDataStore()

const notices = computed(() => data.notices.value)
const canCreateNotice = computed(() => ['admin', 'teacher', 'receptionist'].includes(auth.userRole.value))
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; display: flex; align-items: center; gap: 1rem; }
.card { border-radius: 8px; }
.card-title { color: #003366; font-weight: 600; }
</style>
