import { reactive, computed } from "vue";
import {
  apiErrorMessage,
  createResource,
  deleteResource,
  endpoints,
  listResource,
  updateResource,
} from "../services/api.js";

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
  exams: [],
  results: [],
  fees: [],
  notices: [],
  homework: [],
  books: [],
  vehicles: [],
  payments: [],
  loading: false,
  error: "",
});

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
  teacherSalaries: endpoints.teacherSalaries,
  results: endpoints.results,
  exams: endpoints.exams,
  notices: endpoints.notices,
  homework: endpoints.homework,
  fees: endpoints.fees,
  books: endpoints.books,
};

const setCollection = (name, items) => {
  state[name] = Array.isArray(items) ? items : [];
};

const initialsFrom = (item) => {
  const name = (
    item?.name || [item?.firstname, item?.lastname].filter(Boolean).join(" ")
  ).trim();
  if (!name) return "U";
  const letters = name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return letters || "U";
};

const findById = (collection, id) =>
  state[collection].find((item) => Number(item.id) === Number(id));

const safeAverage = (values) => {
  if (!values.length) return 0;
  return Math.round(
    values.reduce((sum, value) => sum + value, 0) / values.length,
  );
};

export const useDataStore = () => {
  const fetchCollection = async (name) => {
    const endpoint = collectionEndpoints[name];
    if (!endpoint) {
      setCollection(name, []);
      return [];
    }

    try {
      const items = await listResource(endpoint);
      // enrich certain collections with avatar initials for UI convenience
      let payload = items;
      if (
        ["students", "teachers", "users"].includes(name) &&
        Array.isArray(items)
      ) {
        payload = items.map((it) => ({
          ...it,
          avatar: it.avatar || initialsFrom(it),
        }));
      }

      setCollection(name, payload);
      return items;
    } catch (error) {
      // Treat 404 (resource not present on backend) as an empty collection
      const status = error?.response?.status || error?.status;
      if (Number(status) === 404) {
        setCollection(name, []);
        return [];
      }

      state.error = apiErrorMessage(error, `Unable to load ${name}.`);
      throw error;
    }
  };

  const fetchCoreData = async () => {
    state.loading = true;
    state.error = "";

    try {
      await Promise.all([
        fetchCollection("roles"),
        fetchCollection("users"),
        fetchCollection("exams"),
        fetchCollection("classes"),
        fetchCollection("sections"),
        fetchCollection("teachers"),
        fetchCollection("students"),
        fetchCollection("subjects"),
        fetchCollection("attendance"),
        fetchCollection("teacherAttendance"),
        fetchCollection("teacherSalaries"),
        fetchCollection("teacherClasses"),
        fetchCollection("teacherSubjects"),
        fetchCollection("notices"),
        fetchCollection("results"),
        // exams included above
        fetchCollection("homework"),
        fetchCollection("fees"),
        fetchCollection("books"),
      ]);
    } finally {
      state.loading = false;
    }
  };

  const saveCreated = async (collection, endpoint, payload) => {
    const item = await createResource(endpoint, payload);
    await fetchCollection(collection);
    return item;
  };

  const saveUpdated = async (collection, endpoint, id, payload) => {
    const item = await updateResource(endpoint, id, payload);
    await fetchCollection(collection);
    return item;
  };

  const removeItem = async (collection, endpoint, id) => {
    await deleteResource(endpoint, id);
    setCollection(
      collection,
      state[collection].filter((item) => Number(item.id) !== Number(id)),
    );
  };

  const className = (id) =>
    findById("classes", id)?.class_name ||
    findById("classes", id)?.name ||
    id ||
    "";

  const sectionName = (id) =>
    findById("sections", id)?.section_name ||
    findById("sections", id)?.name ||
    id ||
    "";

  const roleName = (id) =>
    findById("roles", id)?.role_name || findById("roles", id)?.name || "";

  const teacherName = (teacher) =>
    [teacher?.firstname, teacher?.lastname].filter(Boolean).join(" ") ||
    teacher?.name ||
    "";

  const studentName = (student) =>
    [student?.firstname, student?.lastname].filter(Boolean).join(" ") ||
    student?.name ||
    "";

  const attendanceRateForStudent = (studentId) => {
    const records = state.attendance.filter(
      (item) => Number(item.student_id) === Number(studentId),
    );

    if (!records.length) return 0;

    const present = records.filter((item) => item.status === "present").length;
    return Math.round((present / records.length) * 100);
  };

  const attendanceRateForTeacher = (teacherId) => {
    const records = state.teacherAttendance.filter(
      (item) => Number(item.teacher_id) === Number(teacherId),
    );

    if (!records.length) return 0;

    const present = records.filter((item) => item.status === "present").length;
    return Math.round((present / records.length) * 100);
  };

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
    exams: computed(() => state.exams),
    results: computed(() => state.results),
    fees: computed(() => state.fees),
    notices: computed(() => state.notices),
    homework: computed(() => state.homework),
    books: computed(() => state.books),
    vehicles: computed(() => state.vehicles),
    payments: computed(() => state.payments),
    loading: computed(() => state.loading),
    error: computed(() => state.error),

    fetchCollection,
    fetchCoreData,
    fetchRoles: () => fetchCollection("roles"),
    fetchUsers: () => fetchCollection("users"),
    fetchStudents: () => fetchCollection("students"),
    fetchTeachers: () => fetchCollection("teachers"),
    fetchClasses: () => fetchCollection("classes"),
    fetchSections: () => fetchCollection("sections"),
    fetchSubjects: () => fetchCollection("subjects"),
    fetchExams: () => fetchCollection("exams"),
    fetchAttendance: () => fetchCollection("attendance"),
    fetchTeacherAttendance: () => fetchCollection("teacherAttendance"),
    fetchTeacherSalaries: () => fetchCollection("teacherSalaries"),
    fetchNotices: () => fetchCollection("notices"),
    fetchResults: () => fetchCollection("results"),
    fetchHomework: () => fetchCollection("homework"),
    fetchFees: () => fetchCollection("fees"),
    fetchBooks: () => fetchCollection("books"),

    addStudent: (student) =>
      saveCreated("students", endpoints.students, student),
    updateStudent: (id, student) =>
      saveUpdated("students", endpoints.students, id, student),
    deleteStudent: (id) => removeItem("students", endpoints.students, id),

    addTeacher: (teacher) =>
      saveCreated("teachers", endpoints.teachers, teacher),
    updateTeacher: (id, teacher) =>
      saveUpdated("teachers", endpoints.teachers, id, teacher),
    deleteTeacher: (id) => removeItem("teachers", endpoints.teachers, id),

    addClass: (classData) =>
      saveCreated("classes", endpoints.classes, classData),
    updateClass: (id, classData) =>
      saveUpdated("classes", endpoints.classes, id, classData),
    deleteClass: (id) => removeItem("classes", endpoints.classes, id),

    addSubject: (subject) =>
      saveCreated("subjects", endpoints.subjects, subject),
    updateSubject: (id, subject) =>
      saveUpdated("subjects", endpoints.subjects, id, subject),
    deleteSubject: (id) => removeItem("subjects", endpoints.subjects, id),

    addExam: (exam) => saveCreated("exams", endpoints.exams, exam),
    updateExam: (id, exam) => saveUpdated("exams", endpoints.exams, id, exam),
    deleteExam: (id) => removeItem("exams", endpoints.exams, id),

    addAttendance: (attendance) =>
      saveCreated("attendance", endpoints.studentAttendance, attendance),
    updateAttendance: (id, attendance) =>
      saveUpdated("attendance", endpoints.studentAttendance, id, attendance),
    addResult: (result) => saveCreated("results", endpoints.results, result),
    updateResult: (id, result) =>
      saveUpdated("results", endpoints.results, id, result),
    deleteResult: (id) => removeItem("results", endpoints.results, id),
    addNotice: (notice) => saveCreated("notices", endpoints.notices, notice),
    updateNotice: (id, notice) =>
      saveUpdated("notices", endpoints.notices, id, notice),
    deleteNotice: (id) => removeItem("notices", endpoints.notices, id),
    addHomework: (homework) =>
      saveCreated("homework", endpoints.homework, homework),
    updateHomework: (id, homework) =>
      saveUpdated("homework", endpoints.homework, id, homework),
    deleteHomework: (id) => removeItem("homework", endpoints.homework, id),
    addFee: (fee) => saveCreated("fees", endpoints.fees, fee),
    updateFee: (id, fee) => saveUpdated("fees", endpoints.fees, id, fee),
    deleteFee: (id) => removeItem("fees", endpoints.fees, id),
    issueBook: (payload) => createResource(`${endpoints.books}/issue`, payload),

    className,
    sectionName,
    roleName,
    teacherName,
    studentName,
    findStudent: (id) => findById("students", id),
    findStudentByUserId: (userId) =>
      state.students.find(
        (s) =>
          String(s.user_id) === String(userId) ||
          String(s.email) === String(userId),
      ),
    findTeacher: (id) => findById("teachers", id),
    findTeacherByUserId: (userId) =>
      state.teachers.find(
        (t) =>
          String(t.user_id) === String(userId) ||
          String(t.email) === String(userId),
      ),
    findClass: (id) => findById("classes", id),
    findSubject: (id) => findById("subjects", id),
    attendanceRateForStudent,
    attendanceRateForTeacher,
    getSubjectsForTeacher: (teacherId) => {
      const links = state.teacherSubjects.filter(
        (ts) => Number(ts.teacher_id) === Number(teacherId),
      );

      return links
        .map((l) =>
          state.subjects.find((s) => Number(s.id) === Number(l.subject_id)),
        )
        .filter(Boolean);
    },
    getClassesForTeacher: (teacherId) => {
      const links = state.teacherClasses.filter(
        (tc) => Number(tc.teacher_id) === Number(teacherId),
      );

      return links
        .map((l) =>
          state.classes.find((c) => Number(c.id) === Number(l.class_id)),
        )
        .filter(Boolean);
    },
    getResultsForStudent: (studentId) =>
      state.results.filter((r) => Number(r.student_id) === Number(studentId)),

    getTotalStudents: () => state.students.length,
    getTotalTeachers: () => state.teachers.length,
    getTotalClasses: () => state.classes.length,
    getTotalSubjects: () => state.subjects.length,
    getActiveStudents: () => state.students.length,
    getAverageAttendance: () =>
      safeAverage(
        state.students.map((student) => attendanceRateForStudent(student.id)),
      ),
    getAverageGPA: () => "0.00",
    getTodayAttendance: () => {
      const today = new Date().toISOString().split("T")[0];
      return state.attendance.filter((item) => item.date === today).length;
    },
    getTotalFeeCollection: () =>
      state.teacherSalaries
        .filter((salary) => salary.status === "paid")
        .reduce((sum, salary) => sum + Number(salary.amount || 0), 0),
    getPendingFees: () =>
      state.teacherSalaries
        .filter((salary) => salary.status === "pending")
        .reduce((sum, salary) => sum + Number(salary.amount || 0), 0),
    getPartialFees: () => 0,
    getTotalOutstandingFees: () =>
      state.teacherSalaries
        .filter((salary) => salary.status === "pending")
        .reduce((sum, salary) => sum + Number(salary.amount || 0), 0),
    getFeeCollectionRate: () => {
      const total = state.teacherSalaries.reduce(
        (sum, salary) => sum + Number(salary.amount || 0),
        0,
      );
      const paid = state.teacherSalaries
        .filter((salary) => salary.status === "paid")
        .reduce((sum, salary) => sum + Number(salary.amount || 0), 0);

      return total > 0 ? Math.round((paid / total) * 100) : 0;
    },
    getStudentsByClass: (classId) =>
      state.students.filter(
        (student) => Number(student.class_id) === Number(classId),
      ),
    getStudentFeeSummary: (studentId) => {
      const fees = state.fees.filter(
        (f) => Number(f.student_id) === Number(studentId),
      );
      const total = fees.reduce((s, f) => s + Number(f.amount || 0), 0);
      const paid = fees
        .filter((f) => f.status === "paid")
        .reduce((s, f) => s + Number(f.amount || 0), 0);

      return { total, paid, outstanding: Math.max(0, total - paid) };
    },
    getMonthlyRevenue: () => {
      const thisMonth = new Date().getMonth();

      return state.teacherSalaries
        .filter((salary) => {
          if (salary.status !== "paid" || !salary.payment_date) return false;
          return new Date(salary.payment_date).getMonth() === thisMonth;
        })
        .reduce((sum, salary) => sum + Number(salary.amount || 0), 0);
    },
  };
};
