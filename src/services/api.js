import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      window.location.href = import.meta.env.BASE_URL + 'login'
    }
    return Promise.reject(err)
  }
)

export const endpoints = {
  login: '/login',
  register: '/register',
  roles: '/roles',
  users: '/user',
  students: '/student',
  teachers: '/teacher',
  classes: '/class',
  sections: '/section',
  subjects: '/subject',
  teacherClasses: '/tclass',
  teacherSubjects: '/tsubject',
  teacherAttendance: '/tattendance',
  teacherSalaries: '/tsalary',
  studentAttendance: '/sattendance',
}

export const listResource = async (endpoint) => {
  const res = await api.get(endpoint)
  const data = res.data
  if (Array.isArray(data)) return data
  if (data?.data && Array.isArray(data.data)) return data.data
  if (typeof data === 'object' && data !== null) {
    const keys = Object.keys(data)
    if (keys.length > 0 && Array.isArray(data[keys[0]])) return data[keys[0]]
  }
  return []
}

export const createResource = async (endpoint, payload) => {
  const res = await api.post(endpoint, payload)
  return res.data?.data ?? res.data
}

export const updateResource = async (endpoint, id, payload) => {
  const res = await api.put(`${endpoint}/${id}`, payload)
  return res.data?.data ?? res.data
}

export const deleteResource = async (endpoint, id) => {
  await api.delete(`${endpoint}/${id}`)
}

export const apiErrorMessage = (error, fallback = 'An error occurred.') => {
  if (!error) return fallback
  const data = error.response?.data
  if (typeof data === 'string') return data
  if (data?.message) return data.message
  if (data?.error) return data.error
  if (error.message) return error.message
  return fallback
}
