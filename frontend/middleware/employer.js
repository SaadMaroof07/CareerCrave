export default defineNuxtRouteMiddleware(() => {
  if (process.client) {
    const authStore = useAuthStore()
    authStore.initAuth()
    if (!authStore.isEmployer) {
      return navigateTo('/jobs')
    }
  }
})