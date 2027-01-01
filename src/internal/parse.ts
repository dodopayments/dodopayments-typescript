// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { FinalRequestOptions } from './request-options';
import { APIConnectionTimeoutError } from '../core/error';
import { type DodoPayments } from '../client';
import { formatRequestDetails, loggerFor } from './utils/log';

export type APIResponseProps = {
  response: Response;
  options: FinalRequestOptions;
  controller: AbortController;
  requestLogID: string;
  retryOfRequestLogID: string | undefined;
  startTime: number;
  removeAbortListener?: () => void;
};

/**
 * Waits until the body is read, but not longer than `timeout` milliseconds. After that, the abort
 * signal of the request has nothing to abort, so its listener is removed.
 */
export async function readBody<T>(
  body: Promise<T>,
  {
    timeout,
    controller,
    removeAbortListener,
  }: { timeout: number; controller: AbortController; removeAbortListener?: (() => void) | undefined },
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timedOut = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new APIConnectionTimeoutError());
      controller.abort();
    }, timeout);
  });
  try {
    return await Promise.race([body, timedOut]);
  } finally {
    clearTimeout(timer);
    removeAbortListener?.();
  }
}

export async function defaultParseResponse<T>(client: DodoPayments, props: APIResponseProps): Promise<T> {
  const { response, requestLogID, retryOfRequestLogID, startTime, controller, removeAbortListener } = props;
  const timeout = props.options.timeout ?? client.timeout;
  const body = await (async () => {
    // fetch refuses to read the body when the status code is 204.
    if (response.status === 204) {
      removeAbortListener?.();
      return null as T;
    }

    if (props.options.__binaryResponse) {
      return response as unknown as T;
    }

    const contentType = response.headers.get('content-type');
    const mediaType = contentType?.split(';')[0]?.trim();
    const isJSON = mediaType?.includes('application/json') || mediaType?.endsWith('+json');
    if (isJSON) {
      const contentLength = response.headers.get('content-length');
      if (contentLength === '0') {
        // if there is no content we can't do anything
        removeAbortListener?.();
        return undefined as T;
      }

      const json = await readBody(response.json(), { timeout, controller, removeAbortListener });
      return json as T;
    }

    const text = await readBody(response.text(), { timeout, controller, removeAbortListener });
    return text as unknown as T;
  })();
  loggerFor(client).debug(
    `[${requestLogID}] response parsed`,
    formatRequestDetails({
      retryOfRequestLogID,
      url: response.url,
      status: response.status,
      body,
      durationMs: Date.now() - startTime,
    }),
  );
  return body;
}
