<template>
  <div>
    <h1 class="page-title">
      <i class="fas fa-id-card"></i>
      My Profile
    </h1>

    <div class="card shadow-sm profile-card">
      <div class="card-header">
        <i class="fas fa-user-circle me-2"></i>
        Account Information
      </div>

      <div class="card-body" v-if="user">

        <div class="text-center mb-4">
          <div class="avatar-circle">
            {{ initials }}
          </div>

          <h4 class="mt-3 mb-1">{{ user.name }}</h4>

          <span class="badge bg-primary">
            {{ roleName }}
          </span>
        </div>

        <div class="row mb-3">
          <div class="col-4 fw-bold text-primary">
            Name
          </div>

          <div class="col-8">
            {{ user.name }}
          </div>
        </div>

        <div class="row mb-3">
          <div class="col-4 fw-bold text-primary">
            Email
          </div>

          <div class="col-8">
            {{ user.email }}
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-4 fw-bold text-primary">
            Role
          </div>

          <div class="col-8">
            {{ roleName }}
          </div>
        </div>

        <router-link
          to="/change-password"
          class="btn btn-primary w-100"
        >
          <i class="fas fa-lock me-2"></i>
          Change Password
        </router-link>

      </div>

      <div
        v-else
        class="card-body text-center text-muted"
      >
        User information not found.
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useAuth } from "../../stores/authStore.js";

const auth = useAuth();

const user = computed(() => auth.currentUser.value);

const initials = computed(() => {
  if (!user.value) return "U";

  const name = user.value.name || "";

  return name
    .split(" ")
    .map((n) => n.charAt(0))
    .join("")
    .substring(0, 2)
    .toUpperCase();
});

const roleName = computed(() => {
  if (!user.value) return "";

  return (
    user.value.role_name ||
    user.value.role?.name ||
    user.value.role ||
    "Unknown"
  );
});
</script>

<style scoped>
.page-title {
  color: #003366;
  font-weight: 700;
  margin-bottom: 25px;
}

.profile-card {
  max-width: 600px;
  border: none;
}

.card-header {
  background: #003366;
  color: white;
  font-weight: bold;
}

.avatar-circle {
  width: 110px;
  height: 110px;
  margin: auto;
  border-radius: 50%;
  background: linear-gradient(135deg, #003366, #0099cc);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 40px;
  color: white;
  font-weight: bold;
}
</style>