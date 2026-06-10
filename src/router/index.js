import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/login',          component: () => import('../views/Login.vue'),                         meta: { public: true } },
  { path: '/register',       component: () => import('../views/Register.vue'),                      meta: { public: true } },
  { path: '/reset-password', component: () => import('../views/ResetPassword.vue'),                 meta: { public: true } },
  { path: '/',               component: () => import('../views/Dashboard.vue'),                     meta: { roles: ['admin','teacher','student'] } },
  { path: '/students',       component: () => import('../views/Student/StudentList.vue'),           meta: { roles: ['admin','teacher'] } },
  { path: '/students/add',   component: () => import('../views/Student/AddStudent.vue'),            meta: { roles: ['admin','teacher'] } },
  { path: '/students/edit/:id', component: () => import('../views/Student/EditStudent.vue'),       meta: { roles: ['admin','teacher'] } },
  { path: '/teachers',       component: () => import('../views/Teacher/TeacherList.vue'),           meta: { roles: ['admin'] } },
  { path: '/teachers/add',   component: () => import('../views/Teacher/AddTeacher.vue'),            meta: { roles: ['admin'] } },
  { path: '/teachers/edit/:id', component: () => import('../views/Teacher/EditTeacher.vue'),       meta: { roles: ['admin'] } },
  { path: '/classes',        component: () => import('../views/Class/ClassList.vue'),               meta: { roles: ['admin','teacher'] } },
  { path: '/classes/add',    component: () => import('../views/Class/AddClass.vue'),                meta: { roles: ['admin','teacher'] } },
  { path: '/classes/edit/:id', component: () => import('../views/Class/EditClass.vue'),            meta: { roles: ['admin'] } },
  { path: '/subjects',       component: () => import('../views/Subject/SubjectList.vue'),           meta: { roles: ['admin','teacher'] } },
  { path: '/subjects/add',   component: () => import('../views/Subject/AddSubject.vue'),            meta: { roles: ['admin'] } },
  { path: '/subjects/edit/:id', component: () => import('../views/Subject/EditSubject.vue'),       meta: { roles: ['admin'] } },
  { path: '/attendance',     component: () => import('../views/Attendance/Attendance.vue'),         meta: { roles: ['admin','teacher'] } },
  { path: '/attendance/report', component: () => import('../views/Attendance/AttendanceReport.vue'), meta: { roles: ['admin','teacher','student'] } },
  { path: '/users',          component: () => import('../views/User/UserList.vue'),                 meta: { roles: ['admin'] } },
  { path: '/profile',        component: () => import('../views/Profile/ProfileView.vue'),           meta: { roles: ['admin','teacher','student'] } },
  { path: '/change-password', component: () => import('../views/ChangePassword.vue'),               meta: { roles: ['admin','teacher','student'] } },
  { path: '/unauthorized',   component: () => import('../views/Unauthorized.vue'),                  meta: {} },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL || '/'),
  routes
})

const getUserRole = () => {
  try {
    const user = JSON.parse(localStorage.getItem('auth_user') || 'null')
    if (!user) return 'guest'
    const direct = (user.role_name || user.role || '').toLowerCase()
    if (direct.includes('admin')) return 'admin'
    if (direct.includes('teacher')) return 'teacher'
    if (direct.includes('student')) return 'student'
    return 'admin'
  } catch { return 'guest' }
}

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('auth_token')

  if (to.meta.public) {
    if (token && to.path === '/login') return next('/')
    return next()
  }

  if (to.path === '/unauthorized') return next()

  if (!token) return next('/login')

  const requiredRoles = to.meta.roles
  if (requiredRoles && requiredRoles.length > 0) {
    const role = getUserRole()
    if (!requiredRoles.includes(role)) return next('/unauthorized')
  }

  next()
})

export default router
