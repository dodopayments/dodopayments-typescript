import { WorkerEntrypoint } from 'cloudflare:workers';

/**
 * The network of an `execute` isolate (`globalOutbound`): each request and each step of a redirect
 * comes here, and only requests to `origin` continue. It has no `connect` handler, so the isolate
 * cannot open sockets.
 */
export class ApiOutbound extends WorkerEntrypoint<Env, { origin: string }> {
  override async fetch(request: Request): Promise<Response> {
    const { origin } = this.ctx.props;
    if (new URL(request.url).origin !== origin) {
      throw new Error(`The code can only send requests to ${origin}.`);
    }
    // Without the `cf` options of the isolate, such as `resolveOverride`.
    return fetch(request, { cf: {} });
  }
}
