import { computed, reactive } from 'vue'
import { api, apiErrorMessage, endpoints } from '../services/api.js'

const state = reactive({
  user: null,
  token: null,
  roles: [],
  loading: false,
  error: ''
})

const normalizeRole = (roleName) => {
  if (!roleName) return 'guest'
  const r = String(roleName).toLowerCase().trim()
  if (r.includes('admin')) return 'admin'
  if (r.includes('teacher')) return 'teacher'
  if (r.includes('student')) return 'student'
  return r
}

export const ROLE_PERMISSIONS = {
  admin: {
    routes: ['*'],
    sidebar: ['dashboard', 'students', 'teachers', 'classes', 'subjects', 'attendance', 'attendance-report', 'users', 'profile', 'change-password'],
    canManageStudents: true,
    canManageTeachers: true,
    canAddClass: true,
    canEditClass: true,
    canDeleteClass: true,
    canManageSubjects: true,
    canManageUsers: true,
    canMarkAttendance: true,
    canViewReports: true,
    canUpdateProfile: true,
  },
  teacher: {
    routes: ['/', '/students', '/students/add', '/students/edit/:id', '/classes', '/classes/add', '/attendance', '/attendance/report', '/subjects', '/profile', '/change-password'],
    sidebar: ['dashboard', 'students', 'classes', 'subjects', 'attendance', 'attendance-report', 'profile', 'change-password'],
    canManageStudents: true,
    canManageTeachers: false,
    canAddClass: true,
    canEditClass: false,
    canDeleteClass: false,
    canManageSubjects: false,
    canManageUsers: false,
    canMarkAttendance: true,
    canViewReports: true,
    canUpdateProfile: true,
  },
  student: {
    routes: ['/', '/attendance/report', '/profile', '/change-password'],
    sidebar: ['dashboard', 'attendance-report', 'profile', 'change-password'],
    canManageStudents: false,
    canManageTeachers: false,
    canAddClass: false,
    canEditClass: false,
    canDeleteClass: false,
    canManageSubjects: false,
    canManageUsers: false,
    canMarkAttendance: false,
    canViewReports: true,
    canUpdateProfile: true,
  },
  guest: {
    routes: [],
    sidebar: [],
    canManageStudents: false,
    canManageTeachers: false,
    canAddClass: false,
    canEditClass: false,
    canDeleteClass: false,
    canManageSubjects: false,
    canManageUsers: false,
    canMarkAttendance: false,
    canViewReports: false,
    canUpdateProfile: false,
  }
}

export const useAuth = () => {
  const initializeAuth = () => {
    const token = localStorage.getItem('auth_token')
    const user = localStorage.getItem('auth_user')
    if (token && user) {
      state.token = token
      try { state.user = JSON.parse(user) } catch { state.user = null }
    }
  }

  const login = async (email, password) => {
    state.loading = true
    state.error = ''
    try {
      const res = await api.post(endpoints.login, { email, password })
      const data = res.data
      const token = data.token || data.access_token || data.data?.token
      const user = data.user || data.data?.user || { email }
      state.token = token
      state.user = user
      localStorage.setItem('auth_token', token)
      localStorage.setItem('auth_user', JSON.stringify(user))
      return { success: true }
    } catch (err) {
      const message = apiErrorMessage(err, 'Login failed. Please check your credentials.')
      state.error = message
      return { success: false, message }
    } finally { state.loading = false }
  }

  const register = async (payload) => {
    state.loading = true
    state.error = ''
    try {
      await api.post(endpoints.register, payload)
      return { success: true, message: 'User registered successfully.' }
    } catch (err) {
      const message = apiErrorMessage(err, 'Registration failed.')
      state.error = message
      return { success: false, message }
    } finally { state.loading = false }
  }

  const logout = () => {
    state.user = null
    state.token = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }

  const loadRoles = async () => {
    try {
      const res = await api.get(endpoints.roles)
      const data = res.data
      state.roles = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : []
    } catch { state.roles = [] }
  }

  const resetPassword = async (email, password) => {
    state.loading = true
    try {
      const res = await api.get(endpoints.users)
      const users = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : []
      const found = users.find((u) => u.email === email)
      if (!found) return { success: false, message: 'User with that email was not found.' }
      await api.put(`${endpoints.users}/${found.id}`, { password })
      return { success: true, message: 'Password updated successfully.' }
    } catch (err) {
      return { success: false, message: apiErrorMessage(err, 'Password reset failed.') }
    } finally { state.loading = false }
  }

  const changePassword = async (user, newPassword) => {
    state.loading = true
    try {
      if (!user?.id) return { success: false, message: 'No user to update.' }
      await api.put(`${endpoints.users}/${user.id}`, { password: newPassword })
      return { success: true, message: 'Password changed successfully.' }
    } catch (err) {
      return { success: false, message: apiErrorMessage(err, 'Password change failed.') }
    } finally { state.loading = false }
  }

  const userRole = computed(() => {
    const u = state.user
    if (!u) return 'guest'
    const direct = u.role_name || u.role
    if (direct) return normalizeRole(direct)
    if (u.role_id && state.roles.length > 0) {
      const roleObj = state.roles.find(r => Number(r.id) === Number(u.role_id))
      if (roleObj) return normalizeRole(roleObj.role_name || roleObj.name)
    }
    return 'admin'
  })

  const permissions = computed(() => ROLE_PERMISSIONS[userRole.value] || ROLE_PERMISSIONS.guest)
  const can = (action) => permissions.value[action] === true

  const canAccessRoute = (path) => {
    const perms = permissions.value
    if (!perms.routes) return false
    if (perms.routes.includes('*')) return true
    return perms.routes.some(r => {
      if (r.includes(':')) {
        const base = r.split('/:')[0]
        return path === base || path.startsWith(base + '/')
      }
      return path === r
    })
  }

  return {
    state,
    isLoggedIn: computed(() => !!state.token),
    currentUser: computed(() => state.user),
    roles: computed(() => state.roles),
    loading: computed(() => state.loading),
    error: computed(() => state.error),
    userRole,
    permissions,
    can,
    canAccessRoute,
    initializeAuth,
    login,
    register,
    logout,
    loadRoles,
    resetPassword,
    changePassword
  }
}
