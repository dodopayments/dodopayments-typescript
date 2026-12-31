// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { ItemsCursorPagination, type ItemsCursorPaginationParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AuditLogs extends APIResource {
  /**
   * Gives one page of the Audit Log of the business in the mode of the API key,
   * newest first.
   */
  list(
    query: AuditLogListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AuditEntriesItemsCursorPagination, AuditEntry> {
    return this._client.getAPIList('/audit-logs', ItemsCursorPagination<AuditEntry>, { query, ...options });
  }

  /**
   * Gives one entry of the Audit Log, with its bodies and its headers.
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<AuditEntry> {
    return this._client.get(path`/audit-logs/${id}`, options);
  }
}

export type AuditEntriesItemsCursorPagination = ItemsCursorPagination<AuditEntry>;

/**
 * One Audit Entry. A text field with no value is null.
 */
export interface AuditEntry {
  id: string;

  /**
   * The name of the operation, for example `create_refund`.
   */
  action: string;

  actor: AuditEntry.Actor;

  category: string;

  /**
   * The fields that the action changed, each with its value before and after.
   */
  changes: unknown;

  context: AuditEntry.Context;

  /**
   * The time of the request or of the event, in UTC.
   */
  created_at: string;

  device: AuditEntry.Device;

  /**
   * The client IP address and its location.
   */
  ip: AuditEntry.IP;

  /**
   * The log that holds an Audit Entry.
   */
  log: 'security' | 'audit';

  /**
   * The IDs of the objects of the action.
   */
  object_ids: Array<string>;

  request: AuditEntry.Request;

  /**
   * The status that a read shows. The table stores `interrupted` as `pending`.
   */
  status: 'pending' | 'succeeded' | 'failed' | 'interrupted';

  /**
   * One sentence that gives the action of the Actor.
   */
  summary: string;

  /**
   * The Surface of an Audit Entry.
   */
  surface:
    | 'dashboard'
    | 'api'
    | 'mcp'
    | 'sentra'
    | 'customer_portal'
    | 'dodo_internal'
    | 'system'
    | 'connected_account_portal';

  /**
   * Null for an entry with no error.
   */
  error?: AuditEntry.Error | null;

  /**
   * Null for an entry with no recorded response.
   */
  response?: AuditEntry.Response | null;
}

export namespace AuditEntry {
  export interface Actor {
    /**
     * The type of the Actor of an Audit Entry.
     */
    type:
      | 'merchant_user'
      | 'api_key'
      | 'oauth_client'
      | 'customer'
      | 'dodo_team'
      | 'system'
      | 'connected_account';

    /**
     * The ID of the API key or of the OAuth client.
     */
    credential_id?: string | null;

    credential_name?: string | null;

    customer_id?: string | null;

    /**
     * For a `customer` Actor, the email of the customer.
     */
    email?: string | null;

    name?: string | null;

    role?: string | null;
  }

  export interface Context {
    business_id: string;

    brand_id?: string | null;

    /**
     * Null for an entry with no mode. Such an entry is in each mode.
     */
    live_mode?: boolean | null;
  }

  export interface Device {
    /**
     * A hash of the Device ID.
     */
    id?: string | null;

    user_agent?: string | null;
  }

  /**
   * The client IP address and its location.
   */
  export interface IP {
    address?: string | null;

    city?: string | null;

    country?: string | null;

    latitude?: number | null;

    longitude?: number | null;
  }

  export interface Request {
    /**
     * The size of the request body in bytes.
     */
    body_bytes: number;

    /**
     * The request ID.
     */
    id?: string | null;

    /**
     * Only the detail route gives this field. Null for an entry with no stored body.
     */
    body?: string | null;

    endpoint?: string | null;

    /**
     * Only the detail route gives this field. Null for an entry with no stored
     * headers.
     */
    headers?: unknown | null;

    /**
     * Null for an entry with no request.
     */
    method?: string | null;
  }

  /**
   * Null for an entry with no error.
   */
  export interface Error {
    code?: string | null;

    message?: string | null;
  }

  /**
   * Null for an entry with no recorded response.
   */
  export interface Response {
    /**
     * The size of the response body in bytes.
     */
    body_bytes: number;

    http_status: number;

    /**
     * Only the detail route gives this field. Null for an entry with no stored body.
     */
    body?: string | null;

    /**
     * Only the detail route gives this field. Null for an entry with no stored
     * headers.
     */
    headers?: unknown | null;
  }
}

export interface AuditLogListParams extends ItemsCursorPaginationParams {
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
   * Only the entries of the customer with this email. A maximum of 256 characters.
   */
  customer_email?: string;

  /**
   * For example `POST`. A maximum of 50 values, each with a maximum of 256
   * characters.
   */
  http_method?: Array<string>;

  /**
   * A maximum of 256 characters.
   */
  ip_address?: string;

  /**
   * An object ID or a request ID, with a maximum of 256 characters.
   */
  search?: string;

  /**
   * A maximum of 50 values.
   */
  status?: Array<'pending' | 'succeeded' | 'failed' | 'interrupted'>;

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

export declare namespace AuditLogs {
  export {
    type AuditEntry as AuditEntry,
    type AuditEntriesItemsCursorPagination as AuditEntriesItemsCursorPagination,
    type AuditLogListParams as AuditLogListParams,
  };
}
