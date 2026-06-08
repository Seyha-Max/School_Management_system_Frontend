import { createRouter, createWebHistory } from "vue-router";
import { useAuth } from "../stores/authStore.js";

import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import ResetPassword from "../views/ResetPassword.vue";
import Dashboard from "../views/Dashboard.vue";

import StudentList from "../views/Student/StudentList.vue";
import AddStudent from "../views/Student/AddStudent.vue";
import EditStudent from "../views/Student/EditStudent.vue";

import TeacherList from "../views/Teacher/TeacherList.vue";
import AddTeacher from "../views/Teacher/AddTeacher.vue";
import EditTeacher from "../views/Teacher/EditTeacher.vue";

import ClassList from "../views/Class/ClassList.vue";
import AddClass from "../views/Class/AddClass.vue";
import EditClass from "../views/Class/EditClass.vue";

import SubjectList from "../views/Subject/SubjectList.vue";
import AddSubject from "../views/Subject/AddSubject.vue";
import EditSubject from "../views/Subject/EditSubject.vue";

import Attendance from "../views/Attendance/Attendance.vue";
import AttendanceReport from "../views/Attendance/AttendanceReport.vue";

import ExamList from "../views/Exam/ExamList.vue";
import AddExam from "../views/Exam/AddExam.vue";
import MarkSheet from "../views/Exam/MarkSheet.vue";
import ResultCard from "../views/Exam/ResultCard.vue";

import FeeList from "../views/Fee/FeeList.vue";
import FeeInvoice from "../views/Fee/FeeInvoice.vue";
import FeeReceipt from "../views/Fee/FeeReceipt.vue";
import FeeReport from "../views/Fee/FeeReport.vue";
import AddFee from "../views/Fee/AddFee.vue";
import EditFee from "../views/Fee/EditFee.vue";

import NoticeBoard from "../views/Notice/NoticeBoard.vue";
import CreateNotice from "../views/Notice/CreateNotice.vue";

import HomeworkList from "../views/Homework/HomeworkList.vue";
import CreateHomework from "../views/Homework/CreateHomework.vue";

import LibraryList from "../views/Library/LibraryList.vue";
import IssueBook from "../views/Library/IssueBook.vue";

import TransportList from "../views/Transport/TransportList.vue";

import Report from "../views/Report/Report.vue";
import ChangePassword from "../views/ChangePassword.vue";
import ProfileView from "../views/Profile/ProfileView.vue";

const routes = [
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { requiresAuth: false },
  },
  {
    path: "/register",
    name: "Register",
    component: Register,
    meta: { requiresAuth: false },
  },
  {
    path: "/reset-password",
    name: "ResetPassword",
    component: ResetPassword,
    meta: { requiresAuth: false },
  },
  {
    path: "/",
    name: "Dashboard",
    component: Dashboard,
    meta: { requiresAuth: true },
  },

  // Student routes
  {
    path: "/students",
    name: "StudentList",
    component: StudentList,
    meta: { requiresAuth: true, roles: ["admin", "teacher", "receptionist"] },
  },
  {
    path: "/students/add",
    name: "AddStudent",
    component: AddStudent,
    meta: { requiresAuth: true, roles: ["admin", "receptionist"] },
  },
  {
    path: "/students/edit/:id",
    name: "EditStudent",
    component: EditStudent,
    meta: { requiresAuth: true, roles: ["admin", "receptionist"] },
  },

  // Teacher routes
  {
    path: "/teachers",
    name: "TeacherList",
    component: TeacherList,
    meta: { requiresAuth: true, roles: ["admin", "receptionist"] },
  },
  {
    path: "/teachers/add",
    name: "AddTeacher",
    component: AddTeacher,
    meta: { requiresAuth: true, roles: ["admin"] },
  },
  {
    path: "/teachers/edit/:id",
    name: "EditTeacher",
    component: EditTeacher,
    meta: { requiresAuth: true, roles: ["admin"] },
  },

  // Class routes
  {
    path: "/classes",
    name: "ClassList",
    component: ClassList,
    meta: { requiresAuth: true, roles: ["admin", "teacher", "receptionist"] },
  },
  {
    path: "/classes/add",
    name: "AddClass",
    component: AddClass,
    meta: { requiresAuth: true, roles: ["admin"] },
  },
  {
    path: "/classes/edit/:id",
    name: "EditClass",
    component: EditClass,
    meta: { requiresAuth: true, roles: ["admin"] },
  },

  // Subject routes
  {
    path: "/subjects",
    name: "SubjectList",
    component: SubjectList,
    meta: { requiresAuth: true, roles: ["admin", "teacher"] },
  },
  {
    path: "/subjects/add",
    name: "AddSubject",
    component: AddSubject,
    meta: { requiresAuth: true, roles: ["admin"] },
  },
  {
    path: "/subjects/edit/:id",
    name: "EditSubject",
    component: EditSubject,
    meta: { requiresAuth: true, roles: ["admin"] },
  },

  // Attendance routes
  {
    path: "/attendance",
    name: "Attendance",
    component: Attendance,
    meta: { requiresAuth: true, roles: ["admin", "teacher"] },
  },
  {
    path: "/attendance-report",
    name: "AttendanceReport",
    component: AttendanceReport,
    meta: { requiresAuth: true, roles: ["admin", "teacher", "parent"] },
  },

  // Exam routes
  {
    path: "/exams",
    name: "ExamList",
    component: ExamList,
    meta: { requiresAuth: true, roles: ["admin", "teacher", "student"] },
  },
  {
    path: "/exams/add",
    name: "AddExam",
    component: AddExam,
    meta: { requiresAuth: true, roles: ["admin", "teacher"] },
  },
  {
    path: "/exams/marks/:id",
    name: "MarkSheet",
    component: MarkSheet,
    meta: { requiresAuth: true, roles: ["admin", "teacher"] },
  },
  {
    path: "/exams/results/:id",
    name: "ResultCard",
    component: ResultCard,
    meta: { requiresAuth: true, roles: ["student", "parent", "admin"] },
  },

  // Fee routes
  {
    path: "/fees",
    name: "FeeList",
    component: FeeList,
    meta: {
      requiresAuth: true,
      roles: ["admin", "accountant", "receptionist"],
    },
  },
  {
    path: "/fees/add",
    name: "AddFee",
    component: AddFee,
    meta: {
      requiresAuth: true,
      roles: ["admin", "accountant", "receptionist"],
    },
  },
  {
    path: "/fees/edit/:id",
    name: "EditFee",
    component: EditFee,
    meta: { requiresAuth: true, roles: ["admin", "accountant"] },
  },
  {
    path: "/fees/invoice/:id",
    name: "FeeInvoice",
    component: FeeInvoice,
    meta: {
      requiresAuth: true,
      roles: ["admin", "accountant", "receptionist"],
    },
  },
  {
    path: "/fees/receipt/:id",
    name: "FeeReceipt",
    component: FeeReceipt,
    meta: {
      requiresAuth: true,
      roles: ["admin", "accountant", "receptionist"],
    },
  },
  {
    path: "/fees/report",
    name: "FeeReport",
    component: FeeReport,
    meta: { requiresAuth: true, roles: ["admin", "accountant"] },
  },

  // Notice routes
  {
    path: "/notices",
    name: "NoticeBoard",
    component: NoticeBoard,
    meta: { requiresAuth: true },
  },
  {
    path: "/notices/create",
    name: "CreateNotice",
    component: CreateNotice,
    meta: { requiresAuth: true, roles: ["admin", "teacher", "receptionist"] },
  },

  // Homework routes
  {
    path: "/homework",
    name: "HomeworkList",
    component: HomeworkList,
    meta: { requiresAuth: true, roles: ["admin", "teacher", "student"] },
  },
  {
    path: "/homework/create",
    name: "CreateHomework",
    component: CreateHomework,
    meta: { requiresAuth: true, roles: ["admin", "teacher"] },
  },

  // Library routes
  {
    path: "/library",
    name: "LibraryList",
    component: LibraryList,
    meta: { requiresAuth: true },
  },
  {
    path: "/library/issue",
    name: "IssueBook",
    component: IssueBook,
    meta: { requiresAuth: true, roles: ["admin"] },
  },

  // Transport routes
  {
    path: "/transport",
    name: "TransportList",
    component: TransportList,
    meta: { requiresAuth: true, roles: ["admin", "receptionist"] },
  },

  // Reports
  {
    path: "/reports",
    name: "Report",
    component: Report,
    meta: { requiresAuth: true, roles: ["admin", "teacher", "accountant"] },
  },

  // Change Password
  {
    path: "/change-password",
    name: "ChangePassword",
    component: ChangePassword,
    meta: { requiresAuth: true },
  },

  // Profile
  {
    path: "/profile",
    name: "ProfileView",
    component: ProfileView,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuth();
  auth.initializeAuth();

  if (to.meta.requiresAuth && !auth.isLoggedIn.value) {
    next("/login");
  } else if (to.path === "/login" && auth.isLoggedIn.value) {
    next("/");
  } else if (to.meta.roles && !to.meta.roles.includes(auth.userRole.value)) {
    next("/");
  } else {
    next();
  }
});

export default router;
