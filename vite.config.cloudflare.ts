import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// @ts-expect-error JS plugin alongside the TS Vite config
import { grokPwaPlugin } from "./scripts/grok-pwa-plugin.mjs";

// These are both runtime configuration and build-time flags in the existing app.
// Defaults here apply only to the isolated Cloudflare build.
process.env.VITE_AUTH_ENABLED ??= "true";
process.env.VITE_PUBLIC_HOSTNAME ??= "jalurmd.pages.dev";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: [
      {
        find: "@/lib/database-url.server",
        replacement: fileURLToPath(
          new URL("./src/lib/database-url.cloudflare.server.ts", import.meta.url),
        ),
      },
      {
        find: "@electric-sql/pglite",
        replacement: fileURLToPath(
          new URL("./src/lib/pglite-disabled.cloudflare.ts", import.meta.url),
        ),
      },
    ],
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    grokPwaPlugin(),
    tailwindcss(),
    tanstackStart({ server: { entry: "./server.cloudflare.ts" } }),
    viteReact(),
  ],
});
