<template>
  <div>
    <h1 class="page-title">Exam Results</h1>
    <div class="row">
      <div v-for="result in data.results.value" :key="result.id" class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none;">
          <div class="card-header" style="background: #003366; color: white;">
            {{ result.exam }}
          </div>
          <div class="card-body">
            <h5>{{ result.student }}</h5>
            <div class="row mt-3">
              <div class="col-6 mb-2">
                <small class="text-muted">Marks</small>
                <p class="fs-5 fw-bold">{{ result.marks }}/{{ result.totalMarks }}</p>
              </div>
              <div class="col-6 mb-2">
                <small class="text-muted">Percentage</small>
                <p class="fs-5 fw-bold">{{ result.percentage }}%</p>
              </div>
              <div class="col-6 mb-2">
                <small class="text-muted">Grade</small>
                <p class="fs-5 fw-bold">{{ result.grade }}</p>
              </div>
              <div class="col-6 mb-2">
                <small class="text-muted">Status</small>
                <p class="fs-5 fw-bold">
                  <span :class="['badge', result.status === 'pass' ? 'bg-success' : 'bg-danger']">
                    {{ result.status }}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; }
</style>
