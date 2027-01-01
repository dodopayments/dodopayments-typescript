// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { IncomingMessage } from 'node:http';
import { ClientOptions } from 'dodopayments';
import { McpOptions } from './options';

const readClientAuthHeaders = (req: IncomingMessage): Partial<ClientOptions> => {
  if (req.headers.authorization) {
    const scheme = req.headers.authorization.split(' ')[0]!;
    const value = req.headers.authorization.slice(scheme.length + 1);
    switch (scheme) {
      case 'Bearer':
        return { bearerToken: req.headers.authorization.slice('Bearer '.length) };
      default:
        throw new Error(
          'Unsupported authorization scheme. Expected the "Authorization" header to be a supported scheme (Bearer).',
        );
    }
  }

  const bearerToken =
    Array.isArray(req.headers['x-dodo-payments-api-key']) ?
      req.headers['x-dodo-payments-api-key'][0]
    : req.headers['x-dodo-payments-api-key'];
  return { bearerToken };
};

/**
 * Returns the credentials that the caller sent. If they are required, throws when there are none.
 */
export const parseClientAuthHeaders = (req: IncomingMessage, required?: boolean): Partial<ClientOptions> => {
  const authOptions = readClientAuthHeaders(req);
  if (required && !Object.values(authOptions).some(Boolean)) {
    throw new Error(
      'Missing credentials. Send them in one of these headers: Authorization, x-dodo-payments-api-key.',
    );
  }
  return authOptions;
};

export const getStainlessApiKey = (req: IncomingMessage, mcpOptions: McpOptions): string | undefined => {
  // Try to get the key from the x-stainless-api-key header
  const headerKey =
    Array.isArray(req.headers['x-stainless-api-key']) ?
      req.headers['x-stainless-api-key'][0]
    : req.headers['x-stainless-api-key'];
  if (headerKey && typeof headerKey === 'string') {
    return headerKey;
  }

  // Fall back to value set in the mcpOptions (e.g. from environment variable), if provided
  return mcpOptions.stainlessApiKey;
};
