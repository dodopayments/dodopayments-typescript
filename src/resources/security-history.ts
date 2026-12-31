// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as AuditLogsAPI from './audit-logs';
import { AuditEntriesItemsCursorPagination } from './audit-logs';
import { ItemsCursorPagination, type ItemsCursorPaginationParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';

export class SecurityHistory extends APIResource {
  /**
   * Gives one page of the Security History of the business, newest first.
   */
  list(
    query: SecurityHistoryListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AuditEntriesItemsCursorPagination, AuditLogsAPI.AuditEntry> {
    return this._client.getAPIList('/security-history', ItemsCursorPagination<AuditLogsAPI.AuditEntry>, {
      query,
      ...options,
    });
  }
}

export interface SecurityHistoryListParams extends ItemsCursorPaginationParams {
  /**
   * A maximum of 50 values, each with a maximum of 256 characters.
   */
  action?: Array<string>;

  /**
   * A maximum of 50 values.
   */
  actor_type?: Array<
    'merchant_user' | 'api_key' | 'oauth_client' | 'customer' | 'dodo_team' | 'system' | 'connected_account'
  >;

  /**
   * A maximum of 50 values, each with a maximum of 256 characters.
   */
  actor_user_id?: Array<string>;

  /**
   * A maximum of 50 values, each with a maximum of 256 characters.
   */
  category?: Array<string>;

  /**
   * Only the entries at this time or later, in UTC. The default is 30 days before
   * `created_at_lte`.
   */
  created_at_gte?: string;

  /**
   * Only the entries at this time or before, in UTC. The default is the current
   * time.
   */
  created_at_lte?: string;

  /**
   * A maximum of 50 values, each with a maximum of 256 characters.
   */
  credential_id?: Array<string>;

  /**
   * A maximum of 50 values, each with a maximum of 256 characters.
   */
  device_id?: Array<string>;

  /**
   * A maximum of 256 characters.
   */
  ip_address?: string;

  /**
   * Only the entries of this mode. With no value, the result has the entries of the
   * two modes.
   */
  mode?: 'live' | 'test';

  /**
   * A maximum of 50 values.
   */
  surface?: Array<
    | 'dashboard'
    | 'api'
    | 'mcp'
    | 'sentra'
    | 'customer_portal'
    | 'dodo_internal'
    | 'system'
    | 'connected_account_portal'
  >;
}

export declare namespace SecurityHistory {
  export { type SecurityHistoryListParams as SecurityHistoryListParams };
}

export { type AuditEntriesItemsCursorPagination };
