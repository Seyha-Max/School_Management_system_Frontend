<template>
  <div>
    <h1 class="page-title"><i class="fas fa-book-open"></i> Library Books</h1>
    
    <div class="mb-4">
      <input v-model="searchQuery" type="text" class="form-control" placeholder="Search books...">
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Total</th>
            <th>Available</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in filteredBooks" :key="book.id">
            <td><strong>{{ book.title }}</strong></td>
            <td>{{ book.author }}</td>
            <td>{{ book.isbn }}</td>
            <td>{{ book.quantity }}</td>
            <td>{{ book.availableCount }}</td>
            <td>
              <span :class="['badge', book.availableCount > 0 ? 'bg-success' : 'bg-danger']">
                {{ book.status }}
              </span>
            </td>
            <td>
              <button class="btn btn-sm btn-primary" :disabled="book.availableCount === 0">
                Issue
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>

import { ref, computed, onMounted } from 'vue'
import { useDataStore } from '../../stores/dataStore.js'

const data = useDataStore()
const searchQuery = ref('')

onMounted(async () => {
  await data.fetchBooks().catch(() => {})
})

const filteredBooks = computed(() => {
  return data.books.value.filter(book =>
    book.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})
</script>

<style scoped>
.page-title { color: #003366; font-weight: 700; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
.table { background: white; border-radius: 8px; }
.table thead { background: #003366; color: white; }
.table tbody tr:hover { background-color: #F8F9FA; }
</style>
