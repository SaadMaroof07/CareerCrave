

export const useJobStore = defineStore('job', () => {
  // State
  const jobs = ref([])
  const selectedJob = ref(null)
  const applications = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const totalJobs = computed(() => jobs.value.length)

  // Actions
  function fetchJobs(params = {}) {
    isLoading.value = true
    error.value = null
    try {
      const data = jobService.getJobs(params)
      jobs.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function fetchJobById(id) {
    isLoading.value = true
    error.value = null
    selectedJob.value = null
    try {
      const data = jobService.getJobById(id)
      selectedJob.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function addJob(jobData) {
    isLoading.value = true
    error.value = null
    try {
      const newJob = jobService.addJob(jobData)
      jobs.value.unshift(newJob)
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function deleteJob(id) {
    isLoading.value = true
    error.value = null
    try {
      jobService.deleteJob(id)
      jobs.value = jobs.value.filter(j => j.id !== parseInt(id))
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function applyJob(jobId, userId) {
    isLoading.value = true
    error.value = null
    try {
      const application = jobService.applyJob(jobId, userId)
      applications.value.unshift(application)
      return true
    } catch (err) {
      error.value = err.message
      return false
    } finally {
      isLoading.value = false
    }
  }

  function fetchMyApplications(userId) {
    isLoading.value = true
    error.value = null
    try {
      const data = jobService.getMyApplications(userId)
      applications.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function fetchJobApplications(employerId) {
    isLoading.value = true
    error.value = null
    try {
      const data = jobService.getJobApplications(employerId)
      applications.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function updateApplicationStatus(applicationId, status) {
    isLoading.value = true
    error.value = null
    try {
      jobService.updateApplicationStatus(applicationId, status)
      const application = applications.value.find(
        a => a.id === applicationId
      )
      if (application) application.status = status
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  return {
    jobs,
    selectedJob,
    applications,
    isLoading,
    error,
    totalJobs,
    fetchJobs,
    fetchJobById,
    addJob,
    deleteJob,
    applyJob,
    fetchMyApplications,
    fetchJobApplications,
    updateApplicationStatus,
  }
})