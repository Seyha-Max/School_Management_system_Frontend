<template>
  <div class="teacher-dashboard">
    <div class="row">
      <div class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-chalkboard-user me-2"></i>My Classes
          </div>
          <div class="card-body">
            <div class="row">
              <div v-for="subject in data.subjects.value.slice(0, 4)" :key="subject.id" class="col-md-6 mb-3">
                <div class="class-card">
                  <h6>{{ subject.name }}</h6>
                  <p><strong>Code:</strong> {{ subject.code }}</p>
                  <p><strong>Classes:</strong> {{ subject.classes }}</p>
                  <p><strong>Type:</strong> <span class="badge" :class="subject.type === 'main' ? 'bg-primary' : 'bg-secondary'">{{ subject.type }}</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-clipboard-check me-2"></i>Recent Results
          </div>
          <div class="card-body">
            <table class="table table-sm">
              <thead>
                <tr>
                  <th>Exam</th>
                  <th>Student</th>
                  <th>Marks</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="result in data.results.value.slice(0, 5)" :key="result.id">
                  <td>{{ result.exam.split(' ')[0] }}</td>
                  <td>{{ result.student }}</td>
                  <td>{{ result.marks }}</td>
                  <td><span class="badge bg-success">{{ result.grade }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-tasks me-2"></i>Assigned Homework
          </div>
          <div class="card-body">
            <div v-for="hw in data.homework.value.slice(0, 3)" :key="hw.id" class="homework-item mb-3">
              <h6>{{ hw.title }}</h6>
              <small class="text-muted">Due: {{ hw.dueDate }}</small>
              <p class="mt-2">{{ hw.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.class-card {
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 10px;
}

.class-card h6 {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 700;
}

.class-card p {
  margin: 8px 0;
  font-size: 14px;
}

.homework-item {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #007bff;
}

.homework-item h6 {
  margin: 0 0 8px 0;
  color: #333;
}
</style>
