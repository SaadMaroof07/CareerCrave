<template>
  <div class="job-detail-page">
    <div class="container">
      <!-- Loading -->
      <div v-if="jobStore.isLoading" class="loading">
        <p>Loading job details...</p>
      </div>

      <!-- Error -->
      <div v-else-if="jobStore.error" class="error">
        <p>{{ jobStore.error }}</p>
        <button @click="navigateTo('/jobs')">Back to Jobs</button>
      </div>

      <!-- Job Detail -->
      <div v-else-if="jobStore.selectedJob" class="job-detail">
        <!-- Back Button -->
        <button class="btn-back" @click="navigateTo('/jobs')">
          ← Back to Jobs
        </button>

        <!-- Job Header -->
        <div class="job-header">
          <div class="company-logo">
            {{ jobStore.selectedJob.company.charAt(0) }}
          </div>
          <div class="job-title-section">
            <h1>{{ jobStore.selectedJob.title }}</h1>
            <p class="company">{{ jobStore.selectedJob.company }}</p>
          </div>
          <span class="job-type" :class="jobStore.selectedJob.type">
            {{ jobStore.selectedJob.type }}
          </span>
        </div>

        <!-- Job Info -->
        <div class="job-info-grid">
          <div class="info-item">
            <span class="info-label">📍 Location</span>
            <span class="info-value">{{ jobStore.selectedJob.location }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">💰 Salary</span>
            <span class="info-value">{{ jobStore.selectedJob.salary }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">🕒 Experience</span>
            <span class="info-value">{{ jobStore.selectedJob.experience }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">📅 Posted</span>
            <span class="info-value">{{ jobStore.selectedJob.postedDate }}</span>
          </div>
        </div>

        <!-- Tags -->
        <div class="job-tags">
          <span
            v-for="tag in jobStore.selectedJob.tags"
            :key="tag"
            class="tag"
          >
            {{ tag }}
          </span>
        </div>

        <!-- Description -->
        <div class="job-section">
          <h2>Job Description</h2>
          <p>{{ jobStore.selectedJob.description }}</p>
        </div>

        <!-- Requirements -->
        <div class="job-section">
          <h2>Requirements</h2>
          <ul>
            <li
              v-for="req in jobStore.selectedJob.requirements"
              :key="req"
            >
              {{ req }}
            </li>
          </ul>
        </div>

        <!-- Apply Button -->
        <div class="apply-section">
          <!-- Login nahi hai -->
          <div v-if="!authStore.isAuthenticated">
            <p>Please login to apply</p>
            <button class="btn-apply" @click="navigateTo('/login')">
              Login to Apply
            </button>
          </div>

          <!-- JobSeeker hai -->
          <div v-else-if="authStore.isJobSeeker">
            <div v-if="alreadyApplied" class="applied-badge">
              ✅ Already Applied
            </div>
            <button
              v-else
              class="btn-apply"
              :disabled="jobStore.isLoading"
              @click="handleApply"
            >
              {{ jobStore.isLoading ? 'Applying...' : 'Apply Now' }}
            </button>
            <p v-if="jobStore.error" class="error-text">
              {{ jobStore.error }}
            </p>
          </div>

          <!-- Employer hai -->
          <div v-else-if="authStore.isEmployer">
            <p class="employer-note">
              You are an employer — you cannot apply for jobs.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default',
})

const route = useRoute()
const jobStore = useJobStore()
const authStore = useAuthStore()

const alreadyApplied = ref(false)

async function handleApply() {
  const success = jobStore.applyJob(
    jobStore.selectedJob.id,
    authStore.user.id
  )
  if (success) {
    alreadyApplied.value = true
  }
}

onMounted(() => {
  jobStore.fetchJobById(route.params.id)
})
</script>

<style scoped>
.job-detail-page {
  min-height: 100vh;
  padding: 40px 20px;
  background-color: #f8faff;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.btn-back {
  background: none;
  border: 1px solid #ddd;
  padding: 8px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  margin-bottom: 25px;
  transition: all 0.2s;
}

.btn-back:hover {
  background-color: #2563eb;
  color: white;
  border-color: #2563eb;
}

.job-header {
  display: flex;
  align-items: center;
  gap: 20px;
  background: white;
  padding: 25px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}

.company-logo {
  width: 60px;
  height: 60px;
  background-color: #eff6ff;
  color: #2563eb;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  font-weight: 700;
  flex-shrink: 0;
}

.job-title-section {
  flex: 1;
}

.job-title-section h1 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 5px;
}

.company {
  color: #666;
  font-size: 1rem;
}

.job-type {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
}

.job-type.fulltime {
  background-color: #d1fae5;
  color: #065f46;
}

.job-type.remote {
  background-color: #ede9fe;
  color: #5b21b6;
}

.job-type.parttime {
  background-color: #fef3c7;
  color: #92400e;
}

.job-type.contract {
  background-color: #fee2e2;
  color: #991b1b;
}

.job-info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-bottom: 20px;
}

.info-item {
  background: white;
  padding: 15px 20px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}

.info-label {
  font-size: 0.8rem;
  color: #666;
}

.info-value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a1a1a;
}

.job-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.tag {
  background-color: #eff6ff;
  color: #2563eb;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.job-section {
  background: white;
  padding: 25px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}

.job-section h2 {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 15px;
  color: #1a1a1a;
}

.job-section p {
  color: #555;
  line-height: 1.7;
}

.job-section ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.job-section ul li {
  color: #555;
  padding-left: 20px;
  position: relative;
}

.job-section ul li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #2563eb;
  font-weight: 700;
}

.apply-section {
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
  text-align: center;
}

.btn-apply {
  background-color: #2563eb;
  color: white;
  padding: 14px 40px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 10px;
}

.btn-apply:hover {
  background-color: #1d4ed8;
}

.btn-apply:disabled {
  background-color: #93c5fd;
  cursor: not-allowed;
}

.applied-badge {
  background-color: #d1fae5;
  color: #065f46;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  display: inline-block;
}

.employer-note {
  color: #666;
  font-style: italic;
}

.error-text {
  color: #cc0000;
  margin-top: 10px;
  font-size: 0.9rem;
}

.loading,
.error {
  text-align: center;
  padding: 60px;
  color: #666;
}
</style>