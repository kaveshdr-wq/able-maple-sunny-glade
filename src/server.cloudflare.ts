/**
 * Cloudflare Workers server entry.
 *
 * Keeps TanStack Start's normal request handling while preserving the platform
 * PWA routes and streaming head injection previously provided by Nitro
 * middleware in server/middleware/grok-pwa.ts.
 */
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import installPageTemplate from "../scripts/install-page.html?raw";
import { grokOgIdentity } from "virtual:grok-og-identity";
import {
  acceptsHtml,
  createHeadInjector,
  isDocumentPath,
  isInstallQuery,
  renderInstallPageHtml,
  renderWebManifest,
} from "../scripts/grok-pwa-shared.mjs";

function requestHost(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-host");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("host") || new URL(request.url).host;
}

function injectHeadStreaming(response: Response, host: string): Response {
  if (!response.body) return response;
  const injector = createHeadInjector({ host, site: grokOgIdentity.site });
  const transformed = response.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        for (const output of injector.push(chunk)) controller.enqueue(output);
      },
      flush(controller) {
        for (const output of injector.flush()) controller.enqueue(output);
      },
    }),
  );
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(transformed, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default createServerEntry({
  async fetch(request, opts) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();
    const host = requestHost(request);

    if (method === "GET") {
      if (
        url.pathname === "/__grok/manifest.webmanifest" ||
        url.pathname === "/__grok/manifest.json"
      ) {
        return new Response(renderWebManifest(host), {
          headers: {
            "content-type": "application/manifest+json; charset=utf-8",
            "cache-control": "no-cache",
          },
        });
      }

      const urlWithQuery = url.pathname + url.search;
      if (
        isInstallQuery(urlWithQuery) &&
        isDocumentPath(url.pathname) &&
        acceptsHtml(request.headers.get("accept"))
      ) {
        return new Response(
          renderInstallPageHtml(installPageTemplate, {
            host,
            url: urlWithQuery,
          }),
          {
            headers: {
              "content-type": "text/html; charset=utf-8",
              "cache-control": "no-cache",
            },
          },
        );
      }
    }

    const response = await handler.fetch(request, opts);
    if (
      method === "GET" &&
      isDocumentPath(url.pathname) &&
      response.body &&
      String(response.headers.get("content-type") ?? "").includes("text/html") &&
      !response.headers.get("content-encoding")
    ) {
      return injectHeadStreaming(response, host);
    }
    return response;
  },
});
