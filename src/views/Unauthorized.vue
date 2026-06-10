<template>
  <div class="unauth-wrap">
    <div class="unauth-card">
      <div class="unauth-icon"><i class="fas fa-lock"></i></div>
      <h2>Access Denied</h2>
      <p>You don't have permission to view this page.</p>
      <router-link to="/" class="btn btn-primary">
        <i class="fas fa-home me-2"></i>Back to Dashboard
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.unauth-wrap {
  display: flex; align-items: center; justify-content: center;
  min-height: 60vh;
}
.unauth-card {
  text-align: center; padding: 3rem;
  background: white; border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
  max-width: 400px; width: 100%;
}
.unauth-icon {
  font-size: 3rem; color: #dc3545; margin-bottom: 1rem;
}
h2 { color: #003366; margin-bottom: 0.5rem; }
p { color: #666; margin-bottom: 1.5rem; }
</style>
