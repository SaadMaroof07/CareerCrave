// export default defineNuxtRouteMiddleware(() => {
//   const authStore = useAuthStore()
//   if (!authStore.isAuthenticated) {
//     return navigateTo('/login')
//   }
// })

export default defineNuxtRouteMiddleware(() => {
  // process.client → Sirf browser mein check karo
  if (process.client) {
    const authStore = useAuthStore()
    authStore.initAuth()
    if (!authStore.isAuthenticated) {
      return navigateTo('/login')
    }
  }
})