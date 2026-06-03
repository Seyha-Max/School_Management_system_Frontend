import { reactive, computed } from 'vue'

export const useDataStore = () => {
  const state = reactive({
    students: [],
    teachers: [],
    classes: [],
    subjects: [],
    attendance: [],
    exams: [],
    results: [],
    fees: [],
    notices: [],
    homework: [],
    books: [],
    vehicles: [],
    payments: []
  })

  return {
    state,
    students: computed(() => state.students),
    teachers: computed(() => state.teachers),
    classes: computed(() => state.classes),
    subjects: computed(() => state.subjects),
    attendance: computed(() => state.attendance),
    exams: computed(() => state.exams),
    results: computed(() => state.results),
    fees: computed(() => state.fees),
    notices: computed(() => state.notices),
    homework: computed(() => state.homework),
    books: computed(() => state.books),
    vehicles: computed(() => state.vehicles),
    payments: computed(() => state.payments),

    // Student methods
    addStudent: (student) => {
      student.id = Math.max(...state.students.map(s => s.id || 0), 0) + 1
      state.students.push(student)
    },
    updateStudent: (id, student) => {
      const index = state.students.findIndex(s => s.id === id)
      if (index !== -1) {
        state.students[index] = { ...state.students[index], ...student }
      }
    },
    deleteStudent: (id) => {
      state.students = state.students.filter(s => s.id !== id)
    },

    // Teacher methods
    addTeacher: (teacher) => {
      teacher.id = Math.max(...state.teachers.map(t => t.id || 0), 0) + 1
      state.teachers.push(teacher)
    },
    updateTeacher: (id, teacher) => {
      const index = state.teachers.findIndex(t => t.id === id)
      if (index !== -1) {
        state.teachers[index] = { ...state.teachers[index], ...teacher }
      }
    },
    deleteTeacher: (id) => {
      state.teachers = state.teachers.filter(t => t.id !== id)
    },

    // Class methods
    addClass: (classData) => {
      classData.id = Math.max(...state.classes.map(c => c.id || 0), 0) + 1
      state.classes.push(classData)
    },
    updateClass: (id, classData) => {
      const index = state.classes.findIndex(c => c.id === id)
      if (index !== -1) {
        state.classes[index] = { ...state.classes[index], ...classData }
      }
    },
    deleteClass: (id) => {
      state.classes = state.classes.filter(c => c.id !== id)
    },

    // Subject methods
    addSubject: (subject) => {
      subject.id = Math.max(...state.subjects.map(s => s.id || 0), 0) + 1
      state.subjects.push(subject)
    },
    updateSubject: (id, subject) => {
      const index = state.subjects.findIndex(s => s.id === id)
      if (index !== -1) {
        state.subjects[index] = { ...state.subjects[index], ...subject }
      }
    },
    deleteSubject: (id) => {
      state.subjects = state.subjects.filter(s => s.id !== id)
    },

    // Fee methods
    addFee: (fee) => {
      fee.id = Math.max(...state.fees.map(f => f.id || 0), 0) + 1
      state.fees.push(fee)
    },
    updateFeeStatus: (id, status, paymentMethod = null) => {
      const index = state.fees.findIndex(f => f.id === id)
      if (index !== -1) {
        state.fees[index].status = status
        state.fees[index].paymentMethod = paymentMethod
        if (status === 'paid') {
          state.fees[index].paidDate = new Date().toISOString().split('T')[0]
          state.fees[index].receipt = `RCP${String(state.payments.length + 1).padStart(3, '0')}`
        }
      }
    },

    // Payment methods
    recordPayment: (payment) => {
      payment.id = Math.max(...state.payments.map(p => p.id || 0), 0) + 1
      state.payments.push(payment)
      // Update fee status
      const feeIndex = state.fees.findIndex(f => f.studentId === payment.studentId && f.status === 'pending')
      if (feeIndex !== -1) {
        state.fees[feeIndex].status = 'paid'
        state.fees[feeIndex].paidDate = new Date().toISOString().split('T')[0]
        state.fees[feeIndex].paymentMethod = payment.method
      }
    },

    // Exam methods
    addExam: (exam) => {
      exam.id = Math.max(...state.exams.map(e => e.id || 0), 0) + 1
      state.exams.push(exam)
    },

    // Result methods
    addResult: (result) => {
      result.id = Math.max(...state.results.map(r => r.id || 0), 0) + 1
      state.results.push(result)
    },

    // Notice methods
    addNotice: (notice) => {
      notice.id = Math.max(...state.notices.map(n => n.id || 0), 0) + 1
      state.notices.push(notice)
    },

    // Homework methods
    addHomework: (homework) => {
      homework.id = Math.max(...state.homework.map(h => h.id || 0), 0) + 1
      state.homework.push(homework)
    },

    // Book methods
    addBook: (book) => {
      book.id = Math.max(...state.books.map(b => b.id || 0), 0) + 1
      state.books.push(book)
    },

    // Statistics & Analytics
    getTotalStudents: () => state.students.length,
    getTotalTeachers: () => state.teachers.length,
    getTotalClasses: () => state.classes.length,
    getTotalSubjects: () => state.subjects.length,
    
    getActiveStudents: () => state.students.filter(s => s.status === 'active').length,
    getAverageAttendance: () => {
      const total = state.students.reduce((sum, s) => sum + s.attendance, 0)
      return Math.round(total / state.students.length)
    },
    getAverageGPA: () => {
      const total = state.students.reduce((sum, s) => sum + s.gpa, 0)
      return (total / state.students.length).toFixed(2)
    },

    getTodayAttendance: () => {
      const today = new Date().toISOString().split('T')[0]
      return state.attendance.filter(a => a.date === today).length
    },

    getTotalFeeCollection: () => {
      return state.fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0)
    },
    getPendingFees: () => {
      return state.fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0)
    },
    getPartialFees: () => {
      return state.fees.filter(f => f.status === 'partial').reduce((sum, f) => sum + (f.amount - (f.paidAmount || 0)), 0)
    },
    getTotalOutstandingFees: () => {
      const pending = state.fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0)
      const partial = state.fees.filter(f => f.status === 'partial').reduce((sum, f) => sum + (f.amount - (f.paidAmount || 0)), 0)
      return pending + partial
    },

    getFeeCollectionRate: () => {
      const total = state.fees.reduce((sum, f) => sum + f.amount, 0)
      const collected = state.fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0)
      const partial = state.fees.filter(f => f.status === 'partial').reduce((sum, f) => sum + (f.paidAmount || 0), 0)
      return total > 0 ? Math.round(((collected + partial) / total) * 100) : 0
    },

    getStudentsByClass: (className) => {
      return state.students.filter(s => s.class === className)
    },

    getMonthlyRevenue: () => {
      const thisMonth = new Date().getMonth()
      return state.payments
        .filter(p => new Date(p.date).getMonth() === thisMonth)
        .reduce((sum, p) => sum + p.amount, 0)
    }
  }
}
