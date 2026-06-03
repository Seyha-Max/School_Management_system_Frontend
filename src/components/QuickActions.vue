<template>
  <div class="quick-actions">
    <h5 class="actions-title">
      <i class="fas fa-bolt"></i>
      Quick Actions
    </h5>

    <div class="actions-grid">
      <button
        v-for="action in actions"
        :key="action.id"
        class="action-btn"
        :class="`btn-${action.color}`"
        @click="handleAction(action)"
      >
        <i :class="action.icon"></i>
        <span>{{ action.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  role: {
    type: String,
    default: 'admin'
  }
})

const actions = {
  admin: [
    { id: 1, label: 'Add Student', icon: 'fas fa-user-plus', color: 'primary', route: '/students/add' },
    { id: 2, label: 'Mark Attendance', icon: 'fas fa-check', color: 'success', route: '/attendance' },
    { id: 3, label: 'Create Exam', icon: 'fas fa-file-alt', color: 'warning', route: '/exams/add' },
    { id: 4, label: 'Post Notice', icon: 'fas fa-bullhorn', color: 'info', route: '/notices/create' },
    { id: 5, label: 'View Reports', icon: 'fas fa-chart-bar', color: 'danger', route: '/reports' },
    { id: 6, label: 'Manage Fees', icon: 'fas fa-credit-card', color: 'primary', route: '/fees' }
  ],
  teacher: [
    { id: 1, label: 'Mark Attendance', icon: 'fas fa-check', color: 'success', route: '/attendance' },
    { id: 2, label: 'Enter Marks', icon: 'fas fa-edit', color: 'warning', route: '/exams/mark-sheet' },
    { id: 3, label: 'Assign Homework', icon: 'fas fa-book', color: 'primary', route: '/homework/create' },
    { id: 4, label: 'View Students', icon: 'fas fa-users', color: 'info', route: '/students' }
  ],
  student: [
    { id: 1, label: 'View Results', icon: 'fas fa-star', color: 'success', route: '/exams/results' },
    { id: 2, label: 'Check Fees', icon: 'fas fa-credit-card', color: 'warning', route: '/fees' },
    { id: 3, label: 'My Attendance', icon: 'fas fa-check', color: 'primary', route: '/attendance' },
    { id: 4, label: 'View Homework', icon: 'fas fa-book', color: 'info', route: '/homework' }
  ],
  parent: [
    { id: 1, label: 'Pay Fees', icon: 'fas fa-credit-card', color: 'success', route: '/fees' },
    { id: 2, label: 'View Results', icon: 'fas fa-star', color: 'warning', route: '/exams/results' },
    { id: 3, label: 'Check Attendance', icon: 'fas fa-check', color: 'primary', route: '/attendance' },
    { id: 4, label: 'Message Teacher', icon: 'fas fa-envelope', color: 'info', route: '/notices' }
  ],
  accountant: [
    { id: 1, label: 'Record Payment', icon: 'fas fa-credit-card', color: 'success', route: '/fees' },
    { id: 2, label: 'View Reports', icon: 'fas fa-chart-bar', color: 'warning', route: '/reports' },
    { id: 3, label: 'Generate Invoice', icon: 'fas fa-file-invoice', color: 'primary', route: '/fees' },
    { id: 4, label: 'View Receipts', icon: 'fas fa-receipt', color: 'info', route: '/fees' }
  ]
}

const currentActions = props.role && actions[props.role] ? actions[props.role] : actions.admin

const handleAction = (action) => {
  if (action.route) {
    router.push(action.route)
  }
}
</script>

<style scoped>
.quick-actions {
  background: white;
  border-radius: 12px;
  padding: 24px;
}

.actions-title {
  margin: 0 0 20px 0;
  color: #003366;
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 12px;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.action-btn i {
  font-size: 20px;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-primary {
  background: linear-gradient(135deg, #003366 0%, #004d99 100%);
}

.btn-success {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
}

.btn-warning {
  background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
  color: #333;
}

.btn-info {
  background: linear-gradient(135deg, #17a2b8 0%, #00bcd4 100%);
}

.btn-danger {
  background: linear-gradient(135deg, #dc3545 0%, #e74c3c 100%);
}

@media (max-width: 768px) {
  .actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .actions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
