// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Me extends APIResource {
  /**
   * Gives the business, the mode and the credential of the API key or OAuth token
   * that makes the request. It needs no scope.
   */
  retrieve(options?: RequestOptions): APIPromise<MeResponse> {
    return this._client.get('/me', options);
  }
}

/**
 * The kind of credential that a bearer token is.
 */
export type CredentialKind = 'api_key' | 'oauth' | 'workload';

export interface MeCredential {
  /**
   * The IP ranges that can use the credential. Empty means no IP limit.
   */
  allowed_cidrs: Array<string>;

  scopes: Array<string>;

  /**
   * The kind of credential that a bearer token is.
   */
  type: CredentialKind;

  /**
   * The prefix of an API key, the grant ID of an OAuth token, or the token reference
   * of a workload token.
   */
  id?: string | null;

  /**
   * Absent for an OAuth token and a workload token.
   */
  created_at?: string | null;

  /**
   * The time when the credential stops working.
   */
  expires_at?: string | null;

  name?: string | null;

  /**
   * True for an API key with no chosen expiry. Absent for an OAuth token and a
   * workload token.
   */
  never_expires?: boolean | null;
}

export interface MeResponse {
  business_id: string;

  credential: MeCredential;

  /**
   * True when the request is in live mode.
   */
  live_mode: boolean;

  business_name?: string | null;
}

export declare namespace Me {
  export {
    type CredentialKind as CredentialKind,
    type MeCredential as MeCredential,
    type MeResponse as MeResponse,
  };
}
