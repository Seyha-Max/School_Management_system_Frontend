<template>
  <div class="dashboard-card" :class="cardClass">
    <div class="card-icon">
      <i :class="icon"></i>
    </div>
    <div class="card-content">
      <h5 class="card-title">{{ title }}</h5>
      <p class="card-value">{{ formattedValue }}</p>
      <p v-if="subtitle" class="card-subtitle">{{ subtitle }}</p>
    </div>
    <div v-if="trend" class="card-trend" :class="trendClass">
      <i :class="trendIcon"></i>
      <span>{{ trend }}%</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'primary',
    validator: (val) => ['primary', 'success', 'warning', 'danger', 'info'].includes(val)
  },
  isCurrency: {
    type: Boolean,
    default: false
  },
  trend: {
    type: [String, Number],
    default: null
  },
  trendUp: {
    type: Boolean,
    default: true
  }
})

const cardClass = computed(() => ({
  [`card-${props.type}`]: true
}))

const trendClass = computed(() => ({
  'trend-up': props.trendUp,
  'trend-down': !props.trendUp
}))

const trendIcon = computed(() => {
  return props.trendUp ? 'fas fa-arrow-up' : 'fas fa-arrow-down'
})

const formattedValue = computed(() => {
  if (props.isCurrency) {
    return `$${Number(props.value).toLocaleString('en-US', { maximumFractionDigits: 0 })}`
  }
  return props.value
})
</script>

<style scoped>
.dashboard-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  border-left: 4px solid #003366;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
}

.dashboard-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.dashboard-card.card-primary {
  border-left-color: #003366;
}

.dashboard-card.card-success {
  border-left-color: #28a745;
}

.dashboard-card.card-warning {
  border-left-color: #ffc107;
}

.dashboard-card.card-danger {
  border-left-color: #dc3545;
}

.dashboard-card.card-info {
  border-left-color: #17a2b8;
}

.card-icon {
  font-size: 32px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: rgba(0, 51, 102, 0.1);
}

.dashboard-card.card-success .card-icon {
  background: rgba(40, 167, 69, 0.1);
  color: #28a745;
}

.dashboard-card.card-primary .card-icon {
  background: rgba(0, 51, 102, 0.1);
  color: #003366;
}

.dashboard-card.card-warning .card-icon {
  background: rgba(255, 193, 7, 0.1);
  color: #ffc107;
}

.dashboard-card.card-danger .card-icon {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
}

.card-content {
  flex: 1;
}

.card-title {
  margin: 0;
  font-size: 14px;
  color: #666;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.card-value {
  margin: 8px 0 0 0;
  font-size: 28px;
  font-weight: 700;
  color: #003366;
  line-height: 1.2;
}

.card-subtitle {
  margin: 4px 0 0 0;
  font-size: 12px;
  color: #999;
}

.card-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.trend-up {
  color: #28a745;
  background: rgba(40, 167, 69, 0.1);
}

.trend-down {
  color: #dc3545;
  background: rgba(220, 53, 69, 0.1);
}

@media (max-width: 768px) {
  .dashboard-card {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .card-value {
    font-size: 24px;
  }

  .card-trend {
    justify-content: center;
  }
}
</style>
