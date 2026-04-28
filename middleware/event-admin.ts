export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const admin = localStorage.getItem('event_admin')
  if (!admin) {
    return navigateTo('/event/admin/login')
  }
})
