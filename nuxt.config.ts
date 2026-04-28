export default defineNuxtConfig({
  ssr: false,

  modules: ["@nuxtjs/supabase"],

  supabase: {
    redirect: false,
    clientOptions: {
      auth: {
        lock: async (
          _name: string,
          _acquireTimeout: number,
          fn: () => Promise<unknown>,
        ) => fn(),
      },
    },
  },

  runtimeConfig: {
    anthropicApiKey: process.env.ANTHROPIC_API_KEY || "",
    adminPassword: process.env.ADMIN_PASSWORD || "admin123",
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || "",
    smtpHost: process.env.SMTP_HOST || "",
    smtpPort: parseInt(process.env.SMTP_PORT || "465"),
    smtpUser: process.env.SMTP_USER || "",
    smtpPass: process.env.SMTP_PASS || "",
    smtpFrom: process.env.SMTP_FROM || "noreply@transplify.com",
    resendApiKey: process.env.RESEND_API_KEY || "",
    public: {
      paystackPublicKey: process.env.PAYSTACK_PUBLIC_KEY || "",
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "",
      mixpanelToken: process.env.NUXT_PUBLIC_MIXPANEL_TOKEN || "",
    },
  },

  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],

  app: {
    head: {
      title:
        "Transplify: Affordable, reliable transportation and logistics platform",

      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content: "Book buses and trucks to move people and goods",
        },
      ],

      script: [{ src: "https://js.paystack.co/v1/inline.js", async: true }],

      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap",
        },
      ],
    },
  },

  css: [
    "~/assets/styles/index.scss",
    "~/assets/styles/main.css",
    "~/assets/fonts/GeneralSans/style.css",
  ],

  vite: {
    server: {
      watch: {
        // Use polling on Windows / OneDrive environments where filesystem
        // events can be unreliable. This makes HMR more reliable.
        usePolling: true,
        interval: 100,
      },
      hmr: {
        protocol: "ws",
        host: "localhost",
      },
    },
  },

  devtools: {
    enabled: true,
  },

  compatibilityDate: "2025-02-10",
});
