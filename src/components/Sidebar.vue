<template>
  <div :class="['sidebar', { 'collapsed': !sidebarOpen }]">
    <ul>
      <!-- Admin Menu -->
      <template v-if="userRole === 'admin'">
        <li class="nav-item section-title">MAIN</li>
        <router-link to="/" class="nav-link" active-class="active">
          <i class="fas fa-home"></i>
          <span>Dashboard</span>
        </router-link>

        <li class="nav-item section-title">ACADEMIC</li>
        <router-link to="/students" class="nav-link" active-class="active">
          <i class="fas fa-users"></i>
          <span>Students</span>
        </router-link>
        <router-link to="/teachers" class="nav-link" active-class="active">
          <i class="fas fa-chalkboard-user"></i>
          <span>Teachers</span>
        </router-link>
        <router-link to="/classes" class="nav-link" active-class="active">
          <i class="fas fa-building"></i>
          <span>Classes</span>
        </router-link>
        <router-link to="/subjects" class="nav-link" active-class="active">
          <i class="fas fa-book"></i>
          <span>Subjects</span>
        </router-link>

        <li class="nav-item section-title">OPERATIONS</li>
        <router-link to="/attendance" class="nav-link" active-class="active">
          <i class="fas fa-clipboard-check"></i>
          <span>Attendance</span>
        </router-link>
        <router-link to="/exams" class="nav-link" active-class="active">
          <i class="fas fa-file-alt"></i>
          <span>Exams</span>
        </router-link>
        <router-link to="/homework" class="nav-link" active-class="active">
          <i class="fas fa-tasks"></i>
          <span>Homework</span>
        </router-link>

        <li class="nav-item section-title">FINANCE</li>
        <router-link to="/fees" class="nav-link" active-class="active">
          <i class="fas fa-money-bill"></i>
          <span>Fees</span>
        </router-link>

        <li class="nav-item section-title">RESOURCES</li>
        <router-link to="/library" class="nav-link" active-class="active">
          <i class="fas fa-book-open"></i>
          <span>Library</span>
        </router-link>
        <router-link to="/transport" class="nav-link" active-class="active">
          <i class="fas fa-bus"></i>
          <span>Transport</span>
        </router-link>

        <li class="nav-item section-title">COMMUNICATION</li>
        <router-link to="/notices" class="nav-link" active-class="active">
          <i class="fas fa-bell"></i>
          <span>Notices</span>
        </router-link>

        <li class="nav-item section-title">REPORTS</li>
        <router-link to="/reports" class="nav-link" active-class="active">
          <i class="fas fa-chart-bar"></i>
          <span>Reports</span>
        </router-link>
      </template>

      <!-- Teacher Menu -->
      <template v-else-if="userRole === 'teacher'">
        <li class="nav-item section-title">MAIN</li>
        <router-link to="/" class="nav-link" active-class="active">
          <i class="fas fa-home"></i>
          <span>Dashboard</span>
        </router-link>

        <li class="nav-item section-title">MY CLASSES</li>
        <router-link to="/classes" class="nav-link" active-class="active">
          <i class="fas fa-building"></i>
          <span>Classes</span>
        </router-link>

        <li class="nav-item section-title">TEACHING</li>
        <router-link to="/attendance" class="nav-link" active-class="active">
          <i class="fas fa-clipboard-check"></i>
          <span>Attendance</span>
        </router-link>
        <router-link to="/exams" class="nav-link" active-class="active">
          <i class="fas fa-file-alt"></i>
          <span>Exams</span>
        </router-link>
        <router-link to="/homework" class="nav-link" active-class="active">
          <i class="fas fa-tasks"></i>
          <span>Homework</span>
        </router-link>

        <li class="nav-item section-title">RESOURCES</li>
        <router-link to="/library" class="nav-link" active-class="active">
          <i class="fas fa-book-open"></i>
          <span>Library</span>
        </router-link>

        <li class="nav-item section-title">COMMUNICATION</li>
        <router-link to="/notices" class="nav-link" active-class="active">
          <i class="fas fa-bell"></i>
          <span>Notices</span>
        </router-link>
      </template>

      <!-- Student Menu -->
      <template v-else-if="userRole === 'student'">
        <li class="nav-item section-title">MAIN</li>
        <router-link to="/" class="nav-link" active-class="active">
          <i class="fas fa-home"></i>
          <span>Dashboard</span>
        </router-link>

        <li class="nav-item section-title">MY ACADEMICS</li>
        <router-link to="/exams" class="nav-link" active-class="active">
          <i class="fas fa-file-alt"></i>
          <span>Exams</span>
        </router-link>
        <router-link to="/homework" class="nav-link" active-class="active">
          <i class="fas fa-tasks"></i>
          <span>Homework</span>
        </router-link>

        <li class="nav-item section-title">MY RECORDS</li>
        <router-link to="/attendance-report" class="nav-link" active-class="active">
          <i class="fas fa-chart-line"></i>
          <span>Attendance</span>
        </router-link>

        <li class="nav-item section-title">RESOURCES</li>
        <router-link to="/library" class="nav-link" active-class="active">
          <i class="fas fa-book-open"></i>
          <span>Library</span>
        </router-link>

        <li class="nav-item section-title">NEWS</li>
        <router-link to="/notices" class="nav-link" active-class="active">
          <i class="fas fa-bell"></i>
          <span>Notices</span>
        </router-link>
      </template>

      <!-- Parent Menu -->
      <template v-else-if="userRole === 'parent'">
        <li class="nav-item section-title">MAIN</li>
        <router-link to="/" class="nav-link" active-class="active">
          <i class="fas fa-home"></i>
          <span>Dashboard</span>
        </router-link>

        <li class="nav-item section-title">CHILD PROGRESS</li>
        <router-link to="/attendance-report" class="nav-link" active-class="active">
          <i class="fas fa-chart-line"></i>
          <span>Attendance</span>
        </router-link>

        <li class="nav-item section-title">FINANCIAL</li>
        <router-link to="/fees" class="nav-link" active-class="active">
          <i class="fas fa-money-bill"></i>
          <span>Fees</span>
        </router-link>

        <li class="nav-item section-title">COMMUNICATION</li>
        <router-link to="/notices" class="nav-link" active-class="active">
          <i class="fas fa-bell"></i>
          <span>Notices</span>
        </router-link>
      </template>

      <!-- Accountant Menu -->
      <template v-else-if="userRole === 'accountant'">
        <li class="nav-item section-title">MAIN</li>
        <router-link to="/" class="nav-link" active-class="active">
          <i class="fas fa-home"></i>
          <span>Dashboard</span>
        </router-link>

        <li class="nav-item section-title">FINANCE</li>
        <router-link to="/fees" class="nav-link" active-class="active">
          <i class="fas fa-money-bill"></i>
          <span>Fees</span>
        </router-link>
        <router-link to="/fees/report" class="nav-link" active-class="active">
          <i class="fas fa-chart-pie"></i>
          <span>Fee Reports</span>
        </router-link>

        <li class="nav-item section-title">REPORTS</li>
        <router-link to="/reports" class="nav-link" active-class="active">
          <i class="fas fa-chart-bar"></i>
          <span>Reports</span>
        </router-link>
      </template>

      <!-- Receptionist Menu -->
      <template v-else-if="userRole === 'receptionist'">
        <li class="nav-item section-title">MAIN</li>
        <router-link to="/" class="nav-link" active-class="active">
          <i class="fas fa-home"></i>
          <span>Dashboard</span>
        </router-link>

        <li class="nav-item section-title">MANAGEMENT</li>
        <router-link to="/students" class="nav-link" active-class="active">
          <i class="fas fa-users"></i>
          <span>Students</span>
        </router-link>
        <router-link to="/classes" class="nav-link" active-class="active">
          <i class="fas fa-building"></i>
          <span>Classes</span>
        </router-link>

        <li class="nav-item section-title">OPERATIONS</li>
        <router-link to="/fees" class="nav-link" active-class="active">
          <i class="fas fa-money-bill"></i>
          <span>Fees</span>
        </router-link>
        <router-link to="/transport" class="nav-link" active-class="active">
          <i class="fas fa-bus"></i>
          <span>Transport</span>
        </router-link>

        <li class="nav-item section-title">COMMUNICATION</li>
        <router-link to="/notices" class="nav-link" active-class="active">
          <i class="fas fa-bell"></i>
          <span>Notices</span>
        </router-link>
      </template>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '../stores/authStore.js'

defineProps({
  sidebarOpen: Boolean
})

defineEmits(['toggle'])

const auth = useAuth()
const userRole = computed(() => auth.userRole.value)
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 250px;
  background: linear-gradient(135deg, #003366 0%, #002244 100%);
  padding-top: 70px;
  z-index: 999;
  overflow-y: auto;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.sidebar.collapsed {
  transform: translateX(-100%);
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar .nav-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar .nav-link {
  color: rgba(255, 255, 255, 0.8);
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
}

.sidebar .nav-link:hover,
.sidebar .nav-link.active {
  color: white;
  background: rgba(0, 153, 204, 0.2);
  padding-left: 2rem;
}

.sidebar .nav-link i {
  margin-right: 10px;
  width: 20px;
}

.sidebar .nav-item.section-title {
  color: rgba(255, 255, 255, 0.5);
  padding: 1rem 1.5rem 0.5rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  border: none;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .sidebar {
    width: 200px;
  }
}

@media (max-width: 576px) {
  .sidebar {
    width: 200px;
  }

  .sidebar .nav-link {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }

  .sidebar .nav-link i {
    margin-right: 8px;
    width: 16px;
  }
}
</style>
