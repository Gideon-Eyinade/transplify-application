export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return;
  const member = localStorage.getItem("event_member");
  if (!member) {
    return navigateTo("/event/book/login");
  }
});
