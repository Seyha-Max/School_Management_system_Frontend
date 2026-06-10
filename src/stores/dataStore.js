import { computed, reactive } from 'vue'
import {
  apiErrorMessage,
  createResource,
  deleteResource,
  endpoints,
  listResource,
  updateResource
} from '../services/api.js'

const state = reactive({
  roles: [],
  users: [],
  students: [],
  teachers: [],
  classes: [],
  sections: [],
  subjects: [],
  attendance: [],
  teacherAttendance: [],
  teacherClasses: [],
  teacherSubjects: [],
  teacherSalaries: [],
  loading: false,
  error: ''
})

const collectionEndpoints = {
  roles: endpoints.roles,
  users: endpoints.users,
  students: endpoints.students,
  teachers: endpoints.teachers,
  classes: endpoints.classes,
  sections: endpoints.sections,
  subjects: endpoints.subjects,
  attendance: endpoints.studentAttendance,
  teacherAttendance: endpoints.teacherAttendance,
  teacherClasses: endpoints.teacherClasses,
  teacherSubjects: endpoints.teacherSubjects,
  teacherSalaries: endpoints.teacherSalaries
}

const initialsFrom = (item) => {
  const name = (
    item?.name || [item?.firstname, item?.lastname].filter(Boolean).join(' ')
  ).trim()
  if (!name) return 'U'
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'U'
}

const findById = (collection, id) =>
  state[collection].find((item) => Number(item.id) === Number(id))

export const useDataStore = () => {
  const fetchCollection = async (name) => {
    const endpoint = collectionEndpoints[name]
    if (!endpoint) {
      state[name] = []
      return []
    }
    try {
      const items = await listResource(endpoint)
      let payload = items
      if (['students', 'teachers', 'users'].includes(name) && Array.isArray(items)) {
        payload = items.map((it) => ({ ...it, avatar: it.avatar || initialsFrom(it) }))
      }
      state[name] = Array.isArray(payload) ? payload : []
      return state[name]
    } catch (error) {
      const status = error?.response?.status || error?.status
      if (Number(status) === 404) {
        state[name] = []
        return []
      }
      state.error = apiErrorMessage(error, `Unable to load ${name}.`)
      throw error
    }
  }

  const fetchCoreData = async () => {
    state.loading = true
    state.error = ''
    try {
      await Promise.all([
        fetchCollection('roles'),
        fetchCollection('users'),
        fetchCollection('classes'),
        fetchCollection('sections'),
        fetchCollection('teachers'),
        fetchCollection('students'),
        fetchCollection('subjects'),
        fetchCollection('attendance'),
        fetchCollection('teacherAttendance'),
        fetchCollection('teacherSalaries'),
        fetchCollection('teacherClasses'),
        fetchCollection('teacherSubjects')
      ])
    } finally {
      state.loading = false
    }
  }

  const saveCreated = async (collection, endpoint, payload) => {
    const item = await createResource(endpoint, payload)
    await fetchCollection(collection)
    return item
  }

  const saveUpdated = async (collection, endpoint, id, payload) => {
    const item = await updateResource(endpoint, id, payload)
    await fetchCollection(collection)
    return item
  }

  const removeItem = async (collection, endpoint, id) => {
    await deleteResource(endpoint, id)
    state[collection] = state[collection].filter(
      (item) => Number(item.id) !== Number(id)
    )
  }

  const className = (id) =>
    findById('classes', id)?.class_name || findById('classes', id)?.name || id || ''

  const sectionName = (id) =>
    findById('sections', id)?.section_name || findById('sections', id)?.name || id || ''

  const teacherName = (teacher) =>
    [teacher?.firstname, teacher?.lastname].filter(Boolean).join(' ') ||
    teacher?.name || ''

  const studentName = (student) =>
    [student?.firstname, student?.lastname].filter(Boolean).join(' ') ||
    student?.name || ''

  const findStudent = (id) => findById('students', id)

  const attendanceRateForStudent = (studentId) => {
    const records = state.attendance.filter(
      (item) => Number(item.student_id) === Number(studentId)
    )
    if (!records.length) return 0
    const present = records.filter((item) => item.status === 'present').length
    return Math.round((present / records.length) * 100)
  }

  const attendanceRateForTeacher = (teacherId) => {
    const records = state.teacherAttendance.filter(
      (item) => Number(item.teacher_id) === Number(teacherId)
    )
    if (!records.length) return 0
    const present = records.filter((item) => item.status === 'present').length
    return Math.round((present / records.length) * 100)
  }

  return {
    state,
    roles: computed(() => state.roles),
    users: computed(() => state.users),
    students: computed(() => state.students),
    teachers: computed(() => state.teachers),
    classes: computed(() => state.classes),
    sections: computed(() => state.sections),
    subjects: computed(() => state.subjects),
    attendance: computed(() => state.attendance),
    teacherAttendance: computed(() => state.teacherAttendance),
    teacherClasses: computed(() => state.teacherClasses),
    teacherSubjects: computed(() => state.teacherSubjects),
    teacherSalaries: computed(() => state.teacherSalaries),
    loading: computed(() => state.loading),
    error: computed(() => state.error),

    fetchCollection,
    fetchCoreData,
    fetchRoles: () => fetchCollection('roles'),
    fetchUsers: () => fetchCollection('users'),
    fetchStudents: () => fetchCollection('students'),
    fetchTeachers: () => fetchCollection('teachers'),
    fetchClasses: () => fetchCollection('classes'),
    fetchSections: () => fetchCollection('sections'),
    fetchSubjects: () => fetchCollection('subjects'),
    fetchAttendance: () => fetchCollection('attendance'),
    fetchTeacherAttendance: () => fetchCollection('teacherAttendance'),
    fetchTeacherSalaries: () => fetchCollection('teacherSalaries'),
    fetchTeacherClasses: () => fetchCollection('teacherClasses'),
    fetchTeacherSubjects: () => fetchCollection('teacherSubjects'),

    addStudent: (s) => saveCreated('students', endpoints.students, s),
    updateStudent: (id, s) => saveUpdated('students', endpoints.students, id, s),
    deleteStudent: (id) => removeItem('students', endpoints.students, id),

    addTeacher: (t) => saveCreated('teachers', endpoints.teachers, t),
    updateTeacher: (id, t) => saveUpdated('teachers', endpoints.teachers, id, t),
    deleteTeacher: (id) => removeItem('teachers', endpoints.teachers, id),

    addClass: (c) => saveCreated('classes', endpoints.classes, c),
    updateClass: (id, c) => saveUpdated('classes', endpoints.classes, id, c),
    deleteClass: (id) => removeItem('classes', endpoints.classes, id),

    addSection: (s) => saveCreated('sections', endpoints.sections, s),
    updateSection: (id, s) => saveUpdated('sections', endpoints.sections, id, s),
    deleteSection: (id) => removeItem('sections', endpoints.sections, id),

    addSubject: (s) => saveCreated('subjects', endpoints.subjects, s),
    updateSubject: (id, s) => saveUpdated('subjects', endpoints.subjects, id, s),
    deleteSubject: (id) => removeItem('subjects', endpoints.subjects, id),

    addAttendance: (a) => saveCreated('attendance', endpoints.studentAttendance, a),
    updateAttendance: (id, a) => saveUpdated('attendance', endpoints.studentAttendance, id, a),
    addTeacherAttendance: (a) => saveCreated('teacherAttendance', endpoints.teacherAttendance, a),
    updateTeacherAttendance: (id, a) => saveUpdated('teacherAttendance', endpoints.teacherAttendance, id, a),

    addUser: (u) => saveCreated('users', endpoints.users, u),
    updateUser: (id, u) => saveUpdated('users', endpoints.users, id, u),
    deleteUser: (id) => removeItem('users', endpoints.users, id),

    findStudent,
    className,
    sectionName,
    teacherName,
    studentName,
    attendanceRateForStudent,
    attendanceRateForTeacher
  }
}
