<template>
  <div>
    <h1 class="page-title">
      <i class="fas fa-calendar-check"></i> Mark Attendance
    </h1>

    <!-- Filter -->
    <div class="card shadow-sm mb-4" style="border: none">
      <div class="card-body">
        <div class="row g-3 align-items-end">
          <!-- Class -->
          <div class="col-md-4">
            <label class="form-label">Class *</label>
            <select v-model="filter.class_id" class="form-select">
              <option value="">Select class</option>
              <option v-for="cls in classes" :key="cls.id" :value="cls.id">
                {{ cls.class_name }}
              </option>
            </select>
          </div>

          <!-- Date -->
          <div class="col-md-4">
            <label class="form-label">Date *</label>
            <input
              v-model="filter.date"
              type="date"
              class="form-control"
              :max="today"
            />
          </div>

          <div class="col-12">
            <button
              class="btn btn-primary"
              @click="loadStudents"
              :disabled="!filter.class_id"
            >
              <i class="fas fa-search me-2"></i>
              Load Students
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loadingStudents" class="alert alert-info">
      Loading students...
    </div>

    <!-- Error -->
    <div v-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <!-- Student Table -->
    <div
      v-if="filteredStudents.length > 0"
      class="card shadow-sm"
      style="border: none"
    >
      <div class="card-header" style="background: #003366; color: white">
        Student Attendance — {{ filter.date }}
      </div>

      <div class="card-body p-0">
        <table class="table table-hover mb-0">
          <thead>
            <tr>
              <th>Student</th>
              <th>Status</th>
              <th>Remark</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="student in filteredStudents" :key="student.id">
              <td>{{ fullName(student) }}</td>

              <td>
                <div class="d-flex gap-3 align-items-center">
                  <div class="form-check">
                    <input
                      class="form-check-input present-radio"
                      type="radio"
                      :name="'status-' + student.id"
                      value="present"
                      v-model="attendanceMap[student.id].status"
                    />
                    <label class="form-check-label text-success fw-bold">
                      Present
                    </label>
                  </div>

                  <div class="form-check">
                    <input
                      class="form-check-input absent-radio"
                      type="radio"
                      :name="'status-' + student.id"
                      value="absent"
                      v-model="attendanceMap[student.id].status"
                    />
                    <label class="form-check-label text-danger fw-bold">
                      Absent
                    </label>
                  </div>

                  <div class="form-check">
                    <input
                      class="form-check-input late-radio"
                      type="radio"
                      :name="'status-' + student.id"
                      value="late"
                      v-model="attendanceMap[student.id].status"
                    />
                    <label class="form-check-label text-warning fw-bold">
                      Late
                    </label>
                  </div>
                </div>
              </td>

              <td>
                <input
                  v-model="attendanceMap[student.id].remark"
                  class="form-control form-control-sm"
                  type="text"
                  placeholder="Optional remark"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card-footer">
        <button
          class="btn btn-success"
          @click="submitAttendance"
          :disabled="saving"
        >
          <span
            v-if="saving"
            class="spinner-border spinner-border-sm me-2"
          ></span>

          <i v-else class="fas fa-save me-2"></i>

          Save Attendance
        </button>
      </div>
    </div>

    <!-- Success -->
    <div v-if="saved" class="alert alert-success mt-3">
      <i class="fas fa-check-circle me-2"></i>
      Attendance saved successfully!
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useDataStore } from "../../stores/dataStore.js";
import { apiErrorMessage } from "../../services/api.js";

const data = useDataStore();

const loadingStudents = ref(false);
const saving = ref(false);
const saved = ref(false);
const error = ref("");

const filteredStudents = ref([]);
const attendanceMap = reactive({});

const today = new Date().toISOString().split("T")[0];

const filter = reactive({
  class_id: "",
  date: today,
});

const classes = computed(() => data.classes.value);

const fullName = (student) => {
  return (
    [student.firstname, student.lastname].filter(Boolean).join(" ") ||
    student.name ||
    student.email ||
    ""
  );
};

const loadStudents = async () => {
  loadingStudents.value = true;
  error.value = "";
  saved.value = false;

  try {
    await data.fetchStudents();

    filteredStudents.value = data.students.value.filter((student) => {
      return Number(student.class_id) === Number(filter.class_id);
    });

    // Clear previous attendance
    Object.keys(attendanceMap).forEach((key) => {
      delete attendanceMap[key];
    });

    filteredStudents.value.forEach((student) => {
      attendanceMap[student.id] = {
        status: "present",
        remark: "",
      };
    });
  } catch (err) {
    error.value = apiErrorMessage(err, "Unable to load students.");
  } finally {
    loadingStudents.value = false;
  }
};

const submitAttendance = async () => {
  saving.value = true;
  error.value = "";
  saved.value = false;

  try {
    const records = filteredStudents.value.map((student) => ({
      student_id: student.id,
      class_id: filter.class_id,
      date: filter.date,
      status: attendanceMap[student.id].status,
      remark: attendanceMap[student.id].remark,
    }));

    await Promise.all(records.map((record) => data.addAttendance(record)));

    saved.value = true;
  } catch (err) {
    error.value = apiErrorMessage(err, "Unable to save attendance.");
  } finally {
    saving.value = false;
  }
};

onMounted(async () => {
  await data.fetchClasses();
});
</script>

<style scoped>
.page-title {
  color: #003366;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}
.form-check-input {
  cursor: pointer;
  width: 18px;
  height: 18px;
}

.present-radio:checked {
  background-color: #198754;
  border-color: #198754;
}

.absent-radio:checked {
  background-color: #dc3545;
  border-color: #dc3545;
}

.late-radio:checked {
  background-color: #ffc107;
  border-color: #ffc107;
}

.form-check-label {
  cursor: pointer;
  user-select: none;
}

.table td {
  vertical-align: middle;
}
.form-label {
  color: #003366;
  font-weight: 600;
}

.table thead {
  background: #003366;
  color: white;
}

.table thead th {
  border: none;
}

.table tbody tr:hover {
  background: #f8f9fa;
}
</style>
