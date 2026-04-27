<template>
  <div class="jobs-page">
    <div class="container">
      <!-- Header -->
      <div class="page-header">
        <h1>Find Your Perfect Job</h1>
        <p>{{ jobStore.totalJobs }} jobs available</p>
      </div>

      <!-- Filters -->
      <div class="filters">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search jobs..."
          @input="handleFilter"
        />
        <select v-model="selectedType" @change="handleFilter">
          <option value="">All Types</option>
          <option value="fulltime">Full Time</option>
          <option value="parttime">Part Time</option>
          <option value="remote">Remote</option>
          <option value="contract">Contract</option>
        </select>
        <input
          v-model="selectedLocation"
          type="text"
          placeholder="Location..."
          @input="handleFilter"
        />
      </div>

      <!-- Loading -->
      <div v-if="jobStore.isLoading" class="loading">
        <p>Loading jobs...</p>
      </div>

      <!-- Error -->
      <div v-else-if="jobStore.error" class="error">
        <p>{{ jobStore.error }}</p>
      </div>

      <!-- Jobs Grid -->
      <div v-else-if="jobStore.jobs.length > 0" class="jobs-grid">
        <JobCard
          v-for="job in jobStore.jobs"
          :key="job.id"
          :job="job"
        />
      </div>

      <!-- No Jobs -->
      <div v-else class="empty">
        <p>No jobs found!</p>
        <button @click="resetFilters">Reset Filters</button>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default',
})

const jobStore = useJobStore()

const searchQuery = ref('')
const selectedType = ref('')
const selectedLocation = ref('')

// URL se query params lo
const route = useRoute()
if (route.query.search) searchQuery.value = route.query.search
if (route.query.type) selectedType.value = route.query.type

function handleFilter() {
  jobStore.fetchJobs({
    search: searchQuery.value,
    type: selectedType.value,
    location: selectedLocation.value,
  })
}

function resetFilters() {
  searchQuery.value = ''
  selectedType.value = ''
  selectedLocation.value = ''
  jobStore.fetchJobs()
}

onMounted(() => {
  jobStore.fetchJobs({
    search: searchQuery.value,
    type: selectedType.value,
  })
})
</script>

<style scoped>
.jobs-page {
  min-height: 100vh;
  padding: 40px 20px;
  background-color: #f8faff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 30px;
}

.page-header h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a1a;
}

.page-header p {
  color: #666;
  margin-top: 5px;
}

.filters {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.filters input,
.filters select {
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
  background: white;
}

.filters input:first-child {
  flex: 1;
  min-width: 200px;
}

.jobs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.loading,
.error,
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
  font-size: 0.9rem;
}
</style>