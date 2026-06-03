<template>
  <div>
    <h1 class="page-title"><i class="fas fa-bus"></i> Transport Management</h1>
    
    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Registration</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Driver</th>
            <th>Route</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="vehicle in vehicles" :key="vehicle.id">
            <td><strong>{{ vehicle.registration }}</strong></td>
            <td>{{ vehicle.type }}</td>
            <td>{{ vehicle.capacity }} Seats</td>
            <td>{{ vehicle.driver }}</td>
            <td>{{ vehicle.route }}</td>
            <td>
              <span :class="['badge', vehicle.status === 'active' ? 'bg-success' : 'bg-danger']">
                {{ vehicle.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()

const vehicles = computed(() => data.vehicles.value)
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
.table tbody tr:hover { background-color: #F8F9FA; }
</style>
