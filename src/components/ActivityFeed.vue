<template>
  <div class="activity-feed">
    <h5 class="feed-title">
      <i class="fas fa-history"></i>
      Recent Activity
    </h5>
    
    <div v-if="activities.length === 0" class="empty-state">
      <p>No recent activities</p>
    </div>

    <div v-else class="activities-list">
      <div v-for="activity in activities.slice(0, 6)" :key="activity.id" class="activity-item">
        <div class="activity-icon" :class="`icon-${activity.type}`">
          <i :class="getIcon(activity.type)"></i>
        </div>
        <div class="activity-content">
          <p class="activity-text">{{ activity.description }}</p>
          <p class="activity-time">{{ formatTime(activity.timestamp) }}</p>
        </div>
        <div class="activity-badge" :class="`badge-${activity.type}`">
          {{ activity.type }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  activities: {
    type: Array,
    default: () => []
  }
})

const getIcon = (type) => {
  const icons = {
    payment: 'fas fa-credit-card',
    enrollment: 'fas fa-user-plus',
    exam: 'fas fa-file-alt',
    attendance: 'fas fa-clipboard-check',
    result: 'fas fa-star',
    notice: 'fas fa-bullhorn',
    default: 'fas fa-circle'
  }
  return icons[type] || icons.default
}

const formatTime = (timestamp) => {
  if (!timestamp) return 'Just now'
  const now = new Date()
  const date = new Date(timestamp)
  const diff = Math.floor((now - date) / 1000)

  if (diff < 60) return 'Just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return date.toLocaleDateString()
}
</script>

<style scoped>
.activity-feed {
  background: white;
  border-radius: 12px;
  padding: 24px;
}

.feed-title {
  margin: 0 0 20px 0;
  color: #003366;
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
}

.activities-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  background: #f8f9fa;
  transition: background 0.3s ease;
}

.activity-item:hover {
  background: #e9ecef;
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
}

.icon-payment {
  background: #28a745;
}

.icon-enrollment {
  background: #007bff;
}

.icon-exam {
  background: #ffc107;
  color: #333;
}

.icon-attendance {
  background: #17a2b8;
}

.icon-result {
  background: #dc3545;
}

.icon-notice {
  background: #6f42c1;
}

.activity-content {
  flex: 1;
}

.activity-text {
  margin: 0;
  color: #333;
  font-weight: 500;
  font-size: 14px;
}

.activity-time {
  margin: 4px 0 0 0;
  color: #999;
  font-size: 12px;
}

.activity-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  text-transform: capitalize;
  white-space: nowrap;
}

.badge-payment {
  background: rgba(40, 167, 69, 0.2);
  color: #28a745;
}

.badge-enrollment {
  background: rgba(0, 123, 255, 0.2);
  color: #007bff;
}

.badge-exam {
  background: rgba(255, 193, 7, 0.2);
  color: #cc9a00;
}

.badge-attendance {
  background: rgba(23, 162, 184, 0.2);
  color: #17a2b8;
}

.badge-result {
  background: rgba(220, 53, 69, 0.2);
  color: #dc3545;
}

.badge-notice {
  background: rgba(111, 66, 193, 0.2);
  color: #6f42c1;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}

@media (max-width: 768px) {
  .activity-item {
    flex-wrap: wrap;
  }

  .activity-badge {
    width: 100%;
    text-align: center;
  }
}
</style>
