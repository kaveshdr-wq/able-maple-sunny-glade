/**
 * Keep jalurmd.pages.dev as the public hostname while the application runtime
 * moves to a Cloudflare Worker.
 *
 * Configure a Pages Service Binding named JALURMD_APP pointing to the
 * jalurmd-app-worker Worker before deploying this middleware.
 *
 * This middleware intentionally forwards every request, including assets,
 * API routes, auth callbacks, and SSR document requests. The downstream Worker
 * therefore sees the original request URL and Host header.
 */
interface JalurMdWorkerBinding {
  fetch(request: Request): Promise<Response>;
}

interface PagesProxyContext {
  request: Request;
  env: {
    JALURMD_APP: JalurMdWorkerBinding;
  };
}

export async function onRequest(context: PagesProxyContext): Promise<Response> {
  return context.env.JALURMD_APP.fetch(context.request);
}
