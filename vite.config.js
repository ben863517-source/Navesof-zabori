import { defineConfig } from "vite";

process.env.VITE_SITE_ORIGIN ||= process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
  : "https://www.navesof.ru";

export default defineConfig({ ssgOptions: { entry: "src/main.jsx" } });
