import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// @ts-expect-error JS plugin alongside the TS Vite config
import { grokPwaPlugin } from "./scripts/grok-pwa-plugin.mjs";
import { isMigrationFile } from "./scripts/migration-plan.mjs";
import { readdirSync } from "node:fs";
import { join } from "node:path";

/** The files src/lib/db.ts globs — same directory, same non-recursive scope. */
function hasGlobbedMigrations(root: string): boolean {
  try {
    return readdirSync(join(root, "migrations")).some(isMigrationFile);
  } catch {
    return false;
  }
}

function pgliteBootstrapPlugin() {
  return {
    name: "app-builder:pglite-bootstrap",
    apply: "serve" as const,
    async configureServer(server: import("vite").ViteDevServer) {
      // Cloudflare local development uses the Hyperdrive binding. Do not
      // silently bootstrap the in-memory PGlite fallback in this environment.
      if (!hasGlobbedMigrations(server.config.root)) return;
      const databaseUrl = process.env.DATABASE_URL;
      if (!databaseUrl?.trim()) return;
      try {
        const mod = (await server.ssrLoadModule("/src/lib/db.ts")) as {
          ensureDbReady?: () => Promise<void>;
        };
        if (typeof mod.ensureDbReady === "function") await mod.ensureDbReady();
      } catch (error) {
        console.error("[cloudflare] DB bootstrap failed:", error);
        throw error;
      }
    },
  };
}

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
    ],
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    pgliteBootstrapPlugin(),
    grokPwaPlugin(),
    tailwindcss(),
    tanstackStart({ server: { entry: "./server.cloudflare.ts" } }),
    viteReact(),
  ],
});
