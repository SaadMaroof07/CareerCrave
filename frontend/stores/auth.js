

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!user.value)
  const isJobSeeker = computed(() => user.value?.role === 'jobseeker')
  const isEmployer = computed(() => user.value?.role === 'employer')
  const isAdmin = computed(() => user.value?.role === 'admin')

  // Actions
  function register(userData) {
    isLoading.value = true
    error.value = null
    try {
      authService.register(userData)
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function login(credentials) {
    isLoading.value = true
    error.value = null
    try {
      const data = authService.login(credentials)
      user.value = data.user
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function logout() {
    authService.logout()
    user.value = null
  }

  function initAuth() {
    const currentUser = authService.getCurrentUser()
    if (currentUser) {
      user.value = currentUser
    }
  }

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    isJobSeeker,
    isEmployer,
    isAdmin,
    register,
    login,
    logout,
    initAuth,
  }
})