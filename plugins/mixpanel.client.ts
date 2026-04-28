import mixpanel from "mixpanel-browser";

export default defineNuxtPlugin((nuxtApp) => {
  const token = useRuntimeConfig().public.mixpanelToken;

  if (!token) {
    console.warn("Mixpanel token not configured. Analytics disabled.");
    return;
  }

  mixpanel.init(token, { persistence: "localStorage" });

  const router = useRouter();
  router.afterEach((to) => {
    mixpanel.track("Page View", {
      path: to.path,
      name: String(to.name ?? ""),
      title: String(to.meta.title ?? "")
    });
  });

  return { provide: { mixpanel } };
});
