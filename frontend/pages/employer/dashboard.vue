<template>
  <div class="dashboard-page">
    <div class="container">
      <div class="page-header">
        <h1>Employer Dashboard</h1>
        <NuxtLink to="/employer/add-job" class="btn-add">
          + Post New Job
        </NuxtLink>
      </div>

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Jobs</h3>
          <p class="stat-number">{{ myJobs.length }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Applications</h3>
          <p class="stat-number">{{ jobStore.applications.length }}</p>
        </div>
        <div class="stat-card">
          <h3>Pending</h3>
          <p class="stat-number">
            {{ jobStore.applications.filter(a => a.status === 'pending').length }}
          </p>
        </div>
      </div>

      <!-- My Posted Jobs -->
      <div class="section">
        <h2>My Posted Jobs</h2>

        <div v-if="myJobs.length === 0" class="empty">
          <p>No jobs posted yet!</p>
          <NuxtLink to="/employer/add-job">Post Your First Job</NuxtLink>
        </div>

        <div v-else class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Type</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="job in myJobs" :key="job.id">
                <td>{{ job.title }}</td>
                <td>
                  <span class="type-badge" :class="job.type">
                    {{ job.type }}
                  </span>
                </td>
                <td>{{ job.location }}</td>
                <td>
                  <span class="status-badge" :class="job.status">
                    {{ job.status }}
                  </span>
                </td>
                <td class="actions">
                  <button
                    class="btn-delete"
                    @click="handleDelete(job.id)"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Applications -->
      <div class="section">
        <h2>Applications Received</h2>

        <div v-if="jobStore.applications.length === 0" class="empty">
          <p>No applications yet!</p>
        </div>

        <div v-else class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Job</th>
                <th>Applied</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="application in jobStore.applications"
                :key="application.id"
              >
                <td>{{ application.job?.title }}</td>
                <td>{{ application.appliedDate }}</td>
                <td>
                  <span class="status-badge" :class="application.status">
                    {{ application.status }}
                  </span>
                </td>
                <td>
                  <select
                    v-if="application.status === 'pending'"
                    @change="handleStatusUpdate(application.id, $event.target.value)"
                    class="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="accepted">Accept</option>
                    <option value="rejected">Reject</option>
                  </select>
                  <span v-else class="no-action">—</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default',
  middleware: ['auth', 'employer'],
})

const jobStore = useJobStore()
const authStore = useAuthStore()

const myJobs = computed(() => {
  return jobStore.jobs.filter(
    j => j.employerId === authStore.user?.id
  )
})

function handleDelete(id) {
  if (confirm('Are you sure you want to delete this job?')) {
    jobStore.deleteJob(id)
  }
}

function handleStatusUpdate(applicationId, status) {
  if (status !== 'pending') {
    jobStore.updateApplicationStatus(applicationId, status)
  }
}

onMounted(() => {
  jobStore.fetchJobs()
  jobStore.fetchJobApplications(authStore.user?.id)
})
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  padding: 40px 20px;
  background-color: #f8faff;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.page-header h1 {
  font-size: 1.8rem;
  font-weight: 700;
}

.btn-add {
  background-color: #2563eb;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s;
}

.btn-add:hover {
  background-color: #1d4ed8;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
  text-align: center;
}

.stat-card h3 {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 10px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2563eb;
}

.section {
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
  margin-bottom: 30px;
}

.section h2 {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 20px;
  color: #1a1a1a;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background-color: #f8faff;
}

th {
  padding: 12px 16px;
  text-align: left;
  font-size: 0.85rem;
  color: #666;
  font-weight: 600;
}

td {
  padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 0.9rem;
  color: #333;
}

.type-badge,
.status-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: capitalize;
}

.type-badge.fulltime { background-color: #d1fae5; color: #065f46; }
.type-badge.remote { background-color: #ede9fe; color: #5b21b6; }
.type-badge.parttime { background-color: #fef3c7; color: #92400e; }
.type-badge.contract { background-color: #fee2e2; color: #991b1b; }

.status-badge.active { background-color: #d1fae5; color: #065f46; }
.status-badge.pending { background-color: #fef3c7; color: #92400e; }
.status-badge.accepted { background-color: #d1fae5; color: #065f46; }
.status-badge.rejected { background-color: #fee2e2; color: #991b1b; }

.actions {
  display: flex;
  gap: 8px;
}

.btn-delete {
  background-color: #fee2e2;
  color: #991b1b;
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-delete:hover {
  background-color: #fecaca;
}

.status-select {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.85rem;
  outline: none;
  cursor: pointer;
}

.no-action {
  color: #ccc;
}

.empty {
  text-align: center;
  padding: 40px;
  color: #666;
}

.empty a {
  color: #2563eb;
  font-weight: 600;
  margin-top: 10px;
  display: block;
}
</style>