import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://libretta.app",
  trailingSlash: "always",
  build: { format: "directory" },
  redirects: {
    "/es/blog/es-legal-grabar-una-conversacion/": "/es/blog/grabar-una-reunion-sin-perderte-la-conversacion/",
  },
});
