<template>
  <div class="applications-page">
    <div class="container">
      <h1>My Applications</h1>

      <!-- Loading -->
      <div v-if="jobStore.isLoading" class="loading">
        <p>Loading applications...</p>
      </div>

      <!-- Empty -->
      <div v-else-if="jobStore.applications.length === 0" class="empty">
        <p>No applications yet!</p>
        <button @click="navigateTo('/jobs')">Browse Jobs</button>
      </div>

      <!-- Applications List -->
      <div v-else class="applications-list">
        <div
          v-for="application in jobStore.applications"
          :key="application.id"
          class="application-card"
        >
          <div class="app-info">
            <div class="company-logo">
              {{ application.job?.company.charAt(0) }}
            </div>
            <div class="app-details">
              <h3>{{ application.job?.title }}</h3>
              <p>{{ application.job?.company }}</p>
              <p class="location">📍 {{ application.job?.location }}</p>
            </div>
          </div>
          <div class="app-right">
            <span class="status-badge" :class="application.status">
              {{ application.status }}
            </span>
            <p class="applied-date">{{ application.appliedDate }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default',
  middleware: ['auth'],
})

const jobStore = useJobStore()
const authStore = useAuthStore()

onMounted(() => {
  jobStore.fetchMyApplications(authStore.user.id)
})
</script>

<style scoped>
.applications-page {
  min-height: 100vh;
  padding: 40px 20px;
  background-color: #f8faff;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 30px;
}

.loading,
.empty {
  text-align: center;
  padding: 60px;
  color: #666;
}

.empty button {
  margin-top: 15px;
  padding: 10px 24px;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.applications-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.application-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}

.app-info {
  display: flex;
  gap: 15px;
  align-items: center;
}

.company-logo {
  width: 50px;
  height: 50px;
  background-color: #eff6ff;
  color: #2563eb;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 700;
}

.app-details h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 3px;
}

.app-details p {
  font-size: 0.85rem;
  color: #666;
}

.location {
  margin-top: 3px;
}

.app-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.status-badge {
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
}

.status-badge.pending {
  background-color: #fef3c7;
  color: #92400e;
}

.status-badge.accepted {
  background-color: #d1fae5;
  color: #065f46;
}

.status-badge.rejected {
  background-color: #fee2e2;
  color: #991b1b;
}

.applied-date {
  font-size: 0.8rem;
  color: #999;
}
</style>