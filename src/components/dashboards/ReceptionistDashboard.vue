<template>
  <div class="receptionist-dashboard">
    <div class="row">
      <div class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-phone me-2"></i>Quick Information
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-4 text-center">
                <div class="info-card">
                  <i class="fas fa-users fa-2x mb-2"></i>
                  <h6>Total Students</h6>
                  <p class="info-value">{{ data.getTotalStudents() }}</p>
                </div>
              </div>
              <div class="col-md-4 text-center">
                <div class="info-card">
                  <i class="fas fa-chalkboard-user fa-2x mb-2"></i>
                  <h6>Total Teachers</h6>
                  <p class="info-value">{{ data.getTotalTeachers() }}</p>
                </div>
              </div>
              <div class="col-md-4 text-center">
                <div class="info-card">
                  <i class="fas fa-school fa-2x mb-2"></i>
                  <h6>Total Classes</h6>
                  <p class="info-value">{{ data.getTotalClasses() }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-list me-2"></i>Latest Notices
          </div>
          <div class="card-body">
            <div v-for="notice in data.notices.value.slice(0, 3)" :key="notice.id" class="notice-item mb-3">
              <div class="d-flex justify-content-between align-items-start">
                <div>
                  <h6 class="mb-1">{{ notice.title }}</h6>
                  <small class="text-muted">{{ notice.date }}</small>
                </div>
                <span :class="['badge', notice.importance === 'high' ? 'bg-danger' : notice.importance === 'medium' ? 'bg-warning' : 'bg-info']">
                  {{ notice.importance }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-bell me-2"></i>Upcoming Events
          </div>
          <div class="card-body">
            <div class="event-item mb-3">
              <i class="fas fa-calendar-alt me-2 text-primary"></i>
              <span><strong>Sports Day</strong> - March 15, 2024</span>
            </div>
            <div class="event-item mb-3">
              <i class="fas fa-calendar-alt me-2 text-warning"></i>
              <span><strong>Parent-Teacher Meeting</strong> - June 10, 2024</span>
            </div>
            <div class="event-item mb-3">
              <i class="fas fa-calendar-alt me-2 text-success"></i>
              <span><strong>Final Exam</strong> - May 15-June 10, 2024</span>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 mb-4">
        <div class="card shadow-sm" style="border: none; border-radius: 8px;">
          <div class="card-header" style="background: #003366; color: white;">
            <i class="fas fa-user me-2"></i>Staff Directory
          </div>
          <div class="card-body">
            <div class="row">
              <div v-for="teacher in data.teachers.value.slice(0, 4)" :key="teacher.id" class="col-md-3 mb-3">
                <div class="staff-card">
                  <div class="staff-avatar">
                    <i class="fas fa-user-circle fa-3x"></i>
                  </div>
                  <h6>{{ teacher.name }}</h6>
                  <p class="text-muted mb-1">{{ teacher.subject }}</p>
                  <small>{{ teacher.phone }}</small>
                </div>
              </div>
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
.info-card {
  background: linear-gradient(135deg, #e7f3ff 0%, #d0e8ff 100%);
  padding: 25px;
  border-radius: 8px;
  margin-bottom: 10px;
  color: #003366;
}

.info-card i {
  color: #003366;
}

.info-value {
  margin: 10px 0 0 0;
  font-size: 24px;
  font-weight: 700;
}

.notice-item {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #003366;
}

.notice-item h6 {
  color: #333;
}

.event-item {
  padding: 12px;
  background: #f8f9fa;
  border-radius: 6px;
  display: flex;
  align-items: center;
}

.staff-card {
  background: linear-gradient(135deg, #f0f4ff 0%, #e8ecff 100%);
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  border: 1px solid #e0e6ff;
}

.staff-avatar {
  color: #003366;
  margin-bottom: 12px;
}

.staff-card h6 {
  margin: 12px 0 6px 0;
  color: #333;
  font-weight: 600;
}

.staff-card p {
  margin: 0;
  color: #666;
}

.staff-card small {
  color: #999;
}
</style>
