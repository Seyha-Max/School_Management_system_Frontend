<template>
  <div class="profile-container">
    <div class="container-fluid py-4">
      <!-- Profile Header -->
      <div class="card mb-4 shadow-sm" style="border: none; border-radius: 12px;">
        <div class="card-body">
          <div class="row align-items-center">
            <div class="col-md-3 text-center">
              <div class="profile-photo-wrapper">
                <img :src="userProfile.photo" :alt="userProfile.name" class="profile-photo">
                <label class="photo-upload-label">
                  <i class="fas fa-camera"></i>
                  <input type="file" accept="image/*" @change="handlePhotoUpload" style="display: none;">
                </label>
              </div>
            </div>
            <div class="col-md-9">
              <div class="profile-info">
                <h2>{{ userProfile.name }}</h2>
                <p class="text-muted mb-0"><strong>Role:</strong> {{ userRole | capitalize }}</p>
                <p class="text-muted mb-3"><strong>Email:</strong> {{ userProfile.email }}</p>
                
                <div class="profile-badges">
                  <span class="badge bg-primary me-2">
                    <i class="fas fa-check-circle me-1"></i>Active
                  </span>
                  <span v-if="userRole === 'student'" class="badge bg-success">
                    <i class="fas fa-graduation-cap me-1"></i>{{ userProfile.class }}
                  </span>
                  <span v-else-if="userRole === 'teacher'" class="badge bg-info">
                    <i class="fas fa-book me-1"></i>{{ userProfile.subject }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabs for different sections -->
      <ul class="nav nav-tabs mb-4" role="tablist">
        <li class="nav-item">
          <a class="nav-link active" data-bs-toggle="tab" href="#personal" role="tab">
            <i class="fas fa-user me-2"></i>Personal Information
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link" data-bs-toggle="tab" href="#contact" role="tab">
            <i class="fas fa-phone me-2"></i>Contact Details
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link" data-bs-toggle="tab" href="#academic" role="tab">
            <i class="fas fa-graduation-cap me-2"></i>Academic
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link" data-bs-toggle="tab" href="#financial" role="tab">
            <i class="fas fa-credit-card me-2"></i>Financial
          </a>
        </li>
      </ul>

      <!-- Tab content -->
      <div class="tab-content">
        <!-- Personal Information Tab -->
        <div class="tab-pane fade show active" id="personal" role="tabpanel">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-body">
              <div class="row mb-4">
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Full Name</label>
                    <input type="text" class="form-control" v-model="userProfile.name" readonly>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Date of Birth</label>
                    <input type="date" class="form-control" v-model="userProfile.dob" readonly>
                  </div>
                </div>
              </div>

              <div class="row mb-4">
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Gender</label>
                    <input type="text" class="form-control" v-model="userProfile.gender" readonly>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Address</label>
                    <textarea class="form-control" v-model="userProfile.address" readonly rows="2"></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Details Tab -->
        <div class="tab-pane fade" id="contact" role="tabpanel">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-body">
              <div class="row mb-4">
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Email Address</label>
                    <input type="email" class="form-control" v-model="userProfile.email" readonly>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Phone Number</label>
                    <input type="tel" class="form-control" v-model="userProfile.phone" readonly>
                  </div>
                </div>
              </div>

              <div v-if="userRole === 'student'" class="row mb-4">
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Father's Name</label>
                    <input type="text" class="form-control" v-model="userProfile.fatherName" readonly>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Mother's Name</label>
                    <input type="text" class="form-control" v-model="userProfile.motherName" readonly>
                  </div>
                </div>
              </div>

              <div class="row mb-4">
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="form-label">Emergency Contact</label>
                    <input type="tel" class="form-control" v-model="userProfile.emergencyContact" readonly>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Academic Tab -->
        <div class="tab-pane fade" id="academic" role="tabpanel">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-body">
              <div v-if="userRole === 'student'" class="row">
                <div class="col-md-3 text-center mb-3">
                  <div class="academic-stat">
                    <h6>GPA</h6>
                    <p class="stat-value">{{ userProfile.gpa }}</p>
                  </div>
                </div>
                <div class="col-md-3 text-center mb-3">
                  <div class="academic-stat">
                    <h6>Attendance</h6>
                    <p class="stat-value">{{ userProfile.attendance }}%</p>
                  </div>
                </div>
                <div class="col-md-3 text-center mb-3">
                  <div class="academic-stat">
                    <h6>Class</h6>
                    <p class="stat-value">{{ userProfile.class }}</p>
                  </div>
                </div>
                <div class="col-md-3 text-center mb-3">
                  <div class="academic-stat">
                    <h6>Roll No.</h6>
                    <p class="stat-value">{{ userProfile.rollNo }}</p>
                  </div>
                </div>
              </div>

              <div v-else-if="userRole === 'teacher'" class="row">
                <div class="col-md-4 mb-3">
                  <div class="academic-stat">
                    <h6>Subject</h6>
                    <p class="stat-value">{{ userProfile.subject }}</p>
                  </div>
                </div>
                <div class="col-md-4 mb-3">
                  <div class="academic-stat">
                    <h6>Experience</h6>
                    <p class="stat-value">{{ userProfile.experience }} Years</p>
                  </div>
                </div>
                <div class="col-md-4 mb-3">
                  <div class="academic-stat">
                    <h6>Qualification</h6>
                    <p class="stat-value">{{ userProfile.qualification }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Financial Tab -->
        <div class="tab-pane fade" id="financial" role="tabpanel">
          <div class="card shadow-sm" style="border: none; border-radius: 8px;">
            <div class="card-body">
              <div v-if="userRole === 'student'" class="row">
                <div class="col-md-6 mb-4">
                  <h6 class="mb-3">Fee Information</h6>
                  <div class="fee-summary" v-if="feeSummary">
                    <p>
                      <strong>Total Fees Due:</strong>
                      <span class="text-danger">${{ feeSummary.total.toLocaleString() }}</span>
                    </p>
                    <p>
                      <strong>Amount Paid:</strong>
                      <span class="text-success">${{ feeSummary.paid.toLocaleString() }}</span>
                    </p>
                    <p>
                      <strong>Outstanding:</strong>
                      <span class="badge bg-danger">${{ feeSummary.outstanding.toLocaleString() }}</span>
                    </p>
                  </div>
                  <div v-else class="text-muted">No fee records available.</div>
                  <button class="btn btn-primary w-100 mt-3" v-if="feeSummary && feeSummary.total > 0">
                    <i class="fas fa-credit-card me-2"></i>Pay Online
                  </button>
                </div>
              </div>

              <div v-else-if="userRole === 'teacher'" class="row">
                <div class="col-md-6 mb-4">
                  <h6 class="mb-3">Salary Information</h6>
                  <div class="fee-summary">
                    <p><strong>Monthly Salary:</strong> <span class="text-success">${{ userProfile.salary }}</span></p>
                    <p><strong>Bank Account:</strong> {{ userProfile.bankAccount }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../../stores/authStore.js'
import { useDataStore } from '../../stores/dataStore.js'
import { assetUrl } from '../../services/api.js'

const auth = useAuthStore()
const data = useDataStore()

const userRole = computed(() => auth.currentUser?.role || 'admin')

const localPhoto = ref(null)

const studentRecord = ref(null)
const teacherRecord = ref(null)
const feeSummary = ref(null)

onMounted(async () => {
  // ensure core data is available
  await data.fetchCoreData().catch(() => {})

  const current = auth.currentUser
  if (current) {
    // try to find matching student/teacher records by user id or email
    const uid = current.id
    studentRecord.value = data.students.value.find(
      (s) => String(s.user_id) === String(uid) || String(s.email) === String(current.email)
    )

    teacherRecord.value = data.teachers.value.find(
      (t) => String(t.user_id) === String(uid) || String(t.email) === String(current.email)
    )
    // load fees and compute summary for student
    if (studentRecord.value) {
      await data.fetchFees().catch(() => {})
      feeSummary.value = data.getStudentFeeSummary(studentRecord.value.id)
    }
  }
})

const userProfile = computed(() => {
  const current = auth.currentUser || {}
  const stu = studentRecord.value || {}
  const teach = teacherRecord.value || {}

  return {
    name: current.name || current.email || '',
    email: current.email || '',
    phone: stu.phone || teach.phone || current.phone || '',
    dob: stu.dob || teach.dob || current.dob || '',
    gender: stu.gender || teach.gender || current.gender || '',
    address: stu.address || teach.address || current.address || '',
    fatherName: stu.father_name || stu.fatherName || '',
    motherName: stu.mother_name || stu.motherName || '',
    emergencyContact: stu.emergency_contact || current.emergencyContact || '',
    photo:
      localPhoto.value || (stu.profile_image ? assetUrl(stu.profile_image) : current.avatar || ''),
    class: data.className(stu.class_id),
    rollNo: stu.roll_no || stu.rollNo || '',
    gpa: stu.gpa || data.getAverageGPA(),
    attendance: stu.id ? data.attendanceRateForStudent(stu.id) : data.getAverageAttendance(),
    subject: teach.subject || '',
    experience: teach.experience || '',
    qualification: teach.qualification || '',
    salary: teach.salary || '' ,
    bankAccount: teach.bankAccount || ''
  }
})

const handlePhotoUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      localPhoto.value = e.target.result
      // Optionally: upload to backend here
    }
    reader.readAsDataURL(file)
  }
}
</script>

<style scoped>
.profile-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%);
  min-height: 100vh;
  padding: 20px 0;
}

.profile-photo-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 20px;
}

.profile-photo {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  border: 4px solid #003366;
  object-fit: cover;
}

.photo-upload-label {
  position: absolute;
  bottom: 10px;
  right: 10px;
  width: 50px;
  height: 50px;
  background: #003366;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.3s ease;
  font-size: 18px;
}

.photo-upload-label:hover {
  background: #004d99;
}

.profile-info h2 {
  color: #003366;
  font-weight: 700;
  margin-bottom: 10px;
}

.profile-badges {
  margin-top: 15px;
}

.nav-tabs {
  border-bottom: 2px solid #ddd;
}

.nav-tabs .nav-link {
  color: #666;
  border: none;
  border-bottom: 3px solid transparent;
  font-weight: 600;
  padding: 12px 20px;
  transition: all 0.3s ease;
}

.nav-tabs .nav-link:hover {
  color: #003366;
  border-bottom-color: #003366;
}

.nav-tabs .nav-link.active {
  color: #003366;
  border-bottom-color: #003366;
  background: none;
}

.academic-stat {
  background: linear-gradient(135deg, #e7f3ff 0%, #d0e8ff 100%);
  padding: 25px;
  border-radius: 8px;
  border-left: 4px solid #003366;
}

.academic-stat h6 {
  color: #333;
  font-weight: 600;
  margin-bottom: 10px;
  font-size: 12px;
  text-transform: uppercase;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #003366;
  margin: 0;
}

.fee-summary {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
}

.fee-summary p {
  margin: 12px 0;
  color: #333;
}

.form-control:readonly {
  background-color: #f8f9fa;
  border-color: #ddd;
  cursor: not-allowed;
}

.form-label {
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

@media (max-width: 768px) {
  .profile-photo {
    width: 150px;
    height: 150px;
  }

  .nav-tabs {
    flex-wrap: wrap;
  }

  .nav-tabs .nav-link {
    padding: 10px 12px;
    font-size: 14px;
  }
}
</style>
