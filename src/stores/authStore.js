import { reactive, computed } from 'vue'

const state = reactive({
  user: null,
  isLoggedIn: false,
  userRole: null,
  token: null
})

// Mock users for demo
const mockUsers = {
  'admin@school.com': {
    id: 1,
    email: 'admin@school.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    avatar: '👨‍💼'
  },
  'teacher@school.com': {
    id: 2,
    email: 'teacher@school.com',
    password: 'teacher123',
    name: 'Teacher User',
    role: 'teacher',
    avatar: '👨‍🏫'
  },
  'student@school.com': {
    id: 3,
    email: 'student@school.com',
    password: 'student123',
    name: 'Student User',
    role: 'student',
    avatar: '👨‍🎓'
  },
  'parent@school.com': {
    id: 4,
    email: 'parent@school.com',
    password: 'parent123',
    name: 'Parent User',
    role: 'parent',
    avatar: '👨‍👩‍👧'
  },
  'accountant@school.com': {
    id: 5,
    email: 'accountant@school.com',
    password: 'accountant123',
    name: 'Accountant User',
    role: 'accountant',
    avatar: '👨‍💻'
  },
  'receptionist@school.com': {
    id: 6,
    email: 'receptionist@school.com',
    password: 'receptionist123',
    name: 'Receptionist User',
    role: 'receptionist',
    avatar: '👩‍💼'
  }
}

export const useAuthStore = () => {
  const login = (email, password) => {
    const user = mockUsers[email]
    if (user && user.password === password) {
      state.user = { ...user }
      delete state.user.password
      state.isLoggedIn = true
      state.userRole = user.role
      state.token = 'mock-token-' + Date.now()
      localStorage.setItem('user', JSON.stringify(state.user))
      localStorage.setItem('token', state.token)
      localStorage.setItem('userRole', state.userRole)
      return { success: true, message: 'Login successful!' }
    }
    return { success: false, message: 'Invalid credentials!' }
  }

  const logout = () => {
    state.user = null
    state.isLoggedIn = false
    state.userRole = null
    state.token = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
  }

  const initializeAuth = () => {
    const savedUser = localStorage.getItem('user')
    const savedToken = localStorage.getItem('token')
    const savedRole = localStorage.getItem('userRole')
    
    if (savedUser && savedToken) {
      state.user = JSON.parse(savedUser)
      state.token = savedToken
      state.userRole = savedRole
      state.isLoggedIn = true
    }
  }

  return {
    state,
    login,
    logout,
    initializeAuth,
    user: computed(() => state.user),
    isLoggedIn: computed(() => state.isLoggedIn),
    userRole: computed(() => state.userRole),
    currentUser: computed(() => state.user),
    availableRoles: computed(() => Object.keys(mockUsers).map(email => ({
      email,
      role: mockUsers[email].role,
      name: mockUsers[email].name
    })))
  }
}

// Export as useAuth for backward compatibility
export const useAuth = useAuthStore
