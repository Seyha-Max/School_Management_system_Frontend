<template>
  <aside :class="['sidebar', { open: sidebarOpen }]">
    <div class="role-badge">
      <i :class="roleIcon"></i>
      <span>{{ roleLabel }}</span>
    </div>

    <nav class="sidebar-nav">
      <router-link to="/" class="nav-item" active-class="active" exact>
        <i class="fas fa-tachometer-alt"></i><span>Dashboard</span>
      </router-link>

      <template v-if="hasSidebar('students')">
        <div class="nav-section">Students</div>
        <router-link to="/students" class="nav-item" active-class="active">
          <i class="fas fa-user-graduate"></i><span>Students</span>
        </router-link>
      </template>

      <template v-if="hasSidebar('teachers')">
        <div class="nav-section">Staff</div>
        <router-link to="/teachers" class="nav-item" active-class="active">
          <i class="fas fa-chalkboard-teacher"></i><span>Teachers</span>
        </router-link>
      </template>

      <template v-if="hasSidebar('classes') || hasSidebar('subjects')">
        <div class="nav-section">Academics</div>
        <router-link v-if="hasSidebar('classes')" to="/classes" class="nav-item" active-class="active">
          <i class="fas fa-building"></i><span>Classes</span>
        </router-link>
        <router-link v-if="hasSidebar('subjects')" to="/subjects" class="nav-item" active-class="active">
          <i class="fas fa-book"></i><span>Subjects</span>
        </router-link>
      </template>

      <div class="nav-section">Attendance</div>

  <!-- Student Attendance -->
  <router-link
    v-if="hasSidebar('attendance')"
    to="/attendance"
    class="nav-item"
    active-class="active"
  >
    <i class="fas fa-calendar-check"></i>
    <span>Student Attendance</span>
  </router-link>

  <!-- Teacher Attendance -->
  <router-link
    v-if="hasSidebar('teacher-attendance')"
    to="/teacher-attendance"
    class="nav-item"
    active-class="active"
  >
    <i class="fas fa-user-check"></i>
    <span>Teacher Attendance</span>
  </router-link>

  <!-- Attendance Report -->
  <router-link
    v-if="hasSidebar('attendance-report')"
    to="/attendance/report"
    class="nav-item"
    active-class="active"
  >
    <i class="fas fa-chart-bar"></i>
    <span>Attendance Report</span>
  </router-link>

      <div class="nav-section">Account</div>
      <router-link v-if="hasSidebar('users')" to="/users" class="nav-item" active-class="active">
        <i class="fas fa-users-cog"></i><span>Users</span>
      </router-link>
      <router-link to="/profile" class="nav-item" active-class="active">
        <i class="fas fa-id-card"></i><span>Profile</span>
      </router-link>
      <router-link to="/change-password" class="nav-item" active-class="active">
        <i class="fas fa-lock"></i><span>Change Password</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth, ROLE_PERMISSIONS } from '../stores/authStore.js'

defineProps({ sidebarOpen: Boolean })

const auth = useAuth()
const hasSidebar = (key) => {
  const perms = ROLE_PERMISSIONS[auth.userRole.value] || ROLE_PERMISSIONS.guest
  return perms.sidebar.includes(key)
}
const roleIcon = computed(() => {
  const r = auth.userRole.value
  if (r === 'admin') return 'fas fa-user-shield'
  if (r === 'teacher') return 'fas fa-chalkboard-teacher'
  if (r === 'student') return 'fas fa-user-graduate'
  return 'fas fa-user'
})
const roleLabel = computed(() => {
  const r = auth.userRole.value
  return r.charAt(0).toUpperCase() + r.slice(1)
})
</script>

<style scoped>
.sidebar {
  position: fixed; top: 60px; left: 0;
  width: 250px; height: calc(100vh - 60px);
  background: #002855; overflow-y: auto;
  z-index: 1040; transition: transform 0.3s ease;
}
.role-badge {
  display: flex; align-items: center; gap: .6rem;
  padding: .75rem 1.25rem;
  background: rgba(0,153,204,.2);
  border-bottom: 1px solid rgba(255,255,255,.08);
  color: #7ad4f0; font-size: .82rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .08em;
}
.sidebar-nav { padding: .5rem 0; }
.nav-section {
  color: rgba(255,255,255,.4); font-size: .68rem;
  font-weight: 700; text-transform: uppercase;
  letter-spacing: .12em; padding: .9rem 1.25rem .3rem;
}
.nav-item {
  display: flex; align-items: center; gap: .75rem;
  color: rgba(255,255,255,.78); text-decoration: none;
  padding: .58rem 1.25rem; font-size: .875rem;
  transition: background .15s, color .15s;
}
.nav-item i { width: 18px; text-align: center; font-size: .875rem; }
.nav-item:hover { background: rgba(255,255,255,.09); color: white; }
.nav-item.active { background: rgba(0,153,204,.3); color: #7ad4f0; border-right: 3px solid #0099cc; }
@media (max-width: 768px) {
  .sidebar { transform: translateX(-100%); }
  .sidebar.open { transform: translateX(0); }
}
</style>
