import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const endpoints = {
  roles: "roles",
  users: "user",
  classes: "class",
  sections: "section",
  teachers: "teacher",
  students: "student",
  subjects: "subject",
  teacherClasses: "tclass",
  teacherSubjects: "tsubject",
  teacherAttendance: "tattendance",
  teacherSalaries: "tsalary",
  studentAttendance: "sattendance",
};

// Additional endpoints used across the app - adjust to match your Laravel routes
export const extraEndpoints = {
  exams: "exam",
  results: "result",
  notices: "notice",
  homework: "homework",
  fees: "fee",
  books: "book",
  vehicles: "vehicle",
  payments: "payment",
};

// merge into endpoints for convenience
Object.assign(endpoints, extraEndpoints);

export const unwrap = (responseOrPayload) => {
  const payload = responseOrPayload?.data ?? responseOrPayload;
  return payload?.data ?? payload;
};

export const toArray = (value) => {
  const unwrapped = unwrap(value);

  if (Array.isArray(unwrapped)) return unwrapped;
  if (!unwrapped) return [];

  return [unwrapped];
};

export const apiErrorMessage = (error, fallback = "Request failed.") => {
  const payload = error?.response?.data;

  if (typeof payload?.message === "string") return payload.message;

  const errors = payload?.errors || payload?.data || payload;
  if (errors && typeof errors === "object") {
    const first = Object.values(errors).flat()[0];
    if (first) return String(first);
  }

  return error?.message || fallback;
};

export const listResource = async (endpoint) => {
  const response = await api.get(`/${endpoint}`);
  return toArray(response);
};

export const getResource = async (endpoint, id) => {
  const response = await api.get(`/${endpoint}/${id}`);
  return unwrap(response);
};

export const createResource = async (endpoint, payload) => {
  const response = await api.post(`/${endpoint}`, payload);
  return unwrap(response);
};

export const updateResource = async (endpoint, id, payload) => {
  const response = await api.put(`/${endpoint}/${id}`, payload);
  return unwrap(response);
};

export const deleteResource = async (endpoint, id) => {
  const response = await api.delete(`/${endpoint}/${id}`);
  return unwrap(response);
};

export const assetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  const apiRoot = API_BASE_URL.replace(/\/api\/?$/, "");
  const normalized = String(path).replace(/^\/+/, "");

  return `${apiRoot}/${normalized}`;
};
