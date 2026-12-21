// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as LicenseKeysAPI from '../license-keys';
import * as MiscAPI from '../misc';
import * as EntitlementsAPI from './entitlements';
import * as ProductsAPI from '../products/products';
import { APIPromise } from '../../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Grants extends APIResource {
  /**
   * GET /entitlements/{id}/grants (public API)
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const entitlementGrant of client.entitlements.grants.list(
   *   'ent_jt7jcvI79Xh8eehqgWdcm',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    id: string,
    query: GrantListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<EntitlementGrantsDefaultPageNumberPagination, EntitlementGrant> {
    return this._client.getAPIList(
      path`/entitlements/${id}/grants`,
      DefaultPageNumberPagination<EntitlementGrant>,
      { query, ...options },
    );
  }

  /**
   * POST /entitlements/{id}/grants (public API). Gives a digital files or feature
   * flag entitlement to a customer with no payment, for example to a customer that
   * you imported.
   *
   * @example
   * ```ts
   * const entitlementGrant =
   *   await client.entitlements.grants.create(
   *     'ent_jt7jcvI79Xh8eehqgWdcm',
   *     { customer_id: 'customer_id' },
   *   );
   * ```
   */
  create(id: string, body: GrantCreateParams, options?: RequestOptions): APIPromise<EntitlementGrant> {
    return this._client.post(path`/entitlements/${id}/grants`, { body, ...options });
  }

  /**
   * PATCH /entitlements/{id}/grants/{grant_id} (public API). Only a license key
   * grant that has a key accepts it.
   *
   * @example
   * ```ts
   * const entitlementGrant =
   *   await client.entitlements.grants.update(
   *     'entg_w0ZCJZgNXuNDdMVzvja6p',
   *     { id: 'ent_jt7jcvI79Xh8eehqgWdcm' },
   *   );
   * ```
   */
  update(grantID: string, params: GrantUpdateParams, options?: RequestOptions): APIPromise<EntitlementGrant> {
    const { id, ...body } = params;
    return this._client.patch(path`/entitlements/${id}/grants/${grantID}`, { body, ...options });
  }

  /**
   * Revoke a single grant. Idempotent: re-revoking an already-revoked grant returns
   * the grant in its current state.
   *
   * @example
   * ```ts
   * const entitlementGrant =
   *   await client.entitlements.grants.revoke(
   *     'entg_w0ZCJZgNXuNDdMVzvja6p',
   *     { id: 'ent_jt7jcvI79Xh8eehqgWdcm' },
   *   );
   * ```
   */
  revoke(grantID: string, params: GrantRevokeParams, options?: RequestOptions): APIPromise<EntitlementGrant> {
    const { id } = params;
    return this._client.delete(path`/entitlements/${id}/grants/${grantID}`, options);
  }

  /**
   * GET /entitlements/grants (public API)
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const entitlementGrant of client.entitlements.grants.listAll()) {
   *   // ...
   * }
   * ```
   */
  listAll(
    query: GrantListAllParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<EntitlementGrantsDefaultPageNumberPagination, EntitlementGrant> {
    return this._client.getAPIList('/entitlements/grants', DefaultPageNumberPagination<EntitlementGrant>, {
      query,
      ...options,
    });
  }

  /**
   * For entitlements whose license-key config uses `manual` fulfillment, grants are
   * created in the `pending` state without a key. Call this endpoint to deliver the
   * key: the grant moves to `delivered`, the customer is emailed the key, and the
   * `license_key.created` and `entitlement_grant.delivered` webhook events are sent.
   *
   * @example
   * ```ts
   * const entitlementGrant =
   *   await client.entitlements.grants.fulfillLicenseKey(
   *     'entg_w0ZCJZgNXuNDdMVzvja6p',
   *     { key: 'key' },
   *   );
   * ```
   */
  fulfillLicenseKey(
    grantID: string,
    body: GrantFulfillLicenseKeyParams,
    options?: RequestOptions,
  ): APIPromise<EntitlementGrant> {
    return this._client.post(path`/grants/${grantID}/license-key`, { body, ...options });
  }
}

export type EntitlementGrantsDefaultPageNumberPagination = DefaultPageNumberPagination<EntitlementGrant>;

/**
 * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
 * and any integration-specific delivery payload.
 */
export interface EntitlementGrant {
  /**
   * Unique identifier of the grant.
   */
  id: string;

  /**
   * Brand id this grant belongs to.
   */
  brand_id: string;

  /**
   * Identifier of the business that owns the grant.
   */
  business_id: string;

  /**
   * Timestamp when the grant was created.
   */
  created_at: string;

  /**
   * Identifier of the customer the grant was issued to.
   */
  customer_id: string;

  /**
   * Identifier of the entitlement this grant was issued from.
   */
  entitlement_id: string;

  /**
   * The integration type of the grant's entitlement (e.g. `license_key`).
   */
  integration_type: EntitlementsAPI.EntitlementIntegrationType;

  /**
   * Arbitrary key-value metadata recorded on the grant.
   */
  metadata: MiscAPI.Metadata;

  /**
   * Lifecycle status of the grant.
   */
  status: 'Pending' | 'Delivered' | 'Failed' | 'Revoked';

  /**
   * Timestamp when the grant was last modified.
   */
  updated_at: string;

  /**
   * Timestamp when the grant transitioned to `delivered`, when applicable.
   */
  delivered_at?: string | null;

  /**
   * Digital-product-delivery payload, present when the entitlement integration is
   * `digital_files`.
   */
  digital_product_delivery?: ProductsAPI.DigitalProductDelivery | null;

  /**
   * Machine-readable code reported when delivery failed, when applicable.
   */
  error_code?: string | null;

  /**
   * Human-readable message reported when delivery failed, when applicable.
   */
  error_message?: string | null;

  /**
   * Typed feature payload, present only when the entitlement integration is
   * `feature_flag`; `null` for every other integration type.
   */
  feature?: EntitlementsAPI.Feature | null;

  /**
   * License-key delivery payload, present when the entitlement integration is
   * `license_key`.
   */
  license_key?: LicenseKeyGrant | null;

  /**
   * Timestamp when `oauth_url` stops being valid, when applicable.
   */
  oauth_expires_at?: string | null;

  /**
   * Customer-facing OAuth URL for OAuth-style integrations. Populated during the
   * customer-portal accept flow; `null` until the customer completes that step, and
   * on grants for non-OAuth integrations.
   */
  oauth_url?: string | null;

  /**
   * Identifier of the payment that triggered this grant, when applicable.
   */
  payment_id?: string | null;

  /**
   * Reason recorded when the grant was revoked, when applicable.
   */
  revocation_reason?: string | null;

  /**
   * Timestamp when the grant transitioned to `revoked`, when applicable.
   */
  revoked_at?: string | null;

  /**
   * Identifier of the subscription that triggered this grant, when applicable.
   */
  subscription_id?: string | null;
}

/**
 * License-key delivery payload, present on grants for `license_key` entitlements.
 * The grant's top-level `status` is the source of truth for the grant's lifecycle.
 */
export interface LicenseKeyGrant {
  /**
   * Identifier of the issued license key.
   */
  id: string;

  /**
   * Number of instances currently active. Activation increments it and deactivation
   * decrements it, so it is a live count and not a total.
   */
  activations_used: number;

  /**
   * Issued license key.
   */
  key: string;

  /**
   * Current status of the license key. Activation fails unless it is `active`, so a
   * client can warn before the customer tries.
   */
  status: LicenseKeysAPI.LicenseKeyStatus;

  /**
   * Maximum activations allowed by the entitlement, when set.
   */
  activations_limit?: number | null;

  /**
   * When the license key expires, when applicable.
   */
  expires_at?: string | null;

  /**
   * The ID of the license key on the platform that the business used before Dodo, if
   * it gave one. The customer portal always sends null.
   */
  external_license_id?: string | null;
}

export interface GrantListParams extends DefaultPageNumberPaginationParams {
  /**
   * Filter by customer ID
   */
  customer_id?: string;

  /**
   * Filter by the ID of the license key on the platform that you used before Dodo
   */
  external_license_id?: string;

  /**
   * Filter by grant status
   */
  status?: 'Pending' | 'Delivered' | 'Failed' | 'Revoked';
}

export interface GrantCreateParams {
  /**
   * The customer that gets the entitlement.
   */
  customer_id: string;

  /**
   * A subscription of the customer whose current product has the entitlement. The
   * grant then follows the subscription: Dodo revokes it on hold and restores it on
   * resume. Omit it for a grant that stays until you revoke it.
   */
  subscription_id?: string | null;
}

export interface GrantUpdateParams {
  /**
   * Path param: Entitlement ID
   */
  id: string;

  /**
   * Body param: The fields of the license key of the grant.
   */
  license_key?: GrantUpdateParams.LicenseKey | null;

  /**
   * Body param: Links the grant and its license key to a subscription of the same
   * customer. The subscription then turns the key off and on, and Dodo makes no
   * second key for it. You cannot send `null`.
   */
  subscription_id?: string | null;
}

export namespace GrantUpdateParams {
  /**
   * The fields of the license key of the grant.
   */
  export interface LicenseKey {
    /**
     * The ID of the license key on the platform that you used before Dodo. It must be
     * unique in your business. Use `null` to remove the ID, or omit this field to
     * leave it unchanged.
     */
    external_license_id?: string | null;
  }
}

export interface GrantRevokeParams {
  /**
   * Entitlement ID
   */
  id: string;
}

export interface GrantListAllParams extends DefaultPageNumberPaginationParams {
  /**
   * Filter by the ID of the license key on the platform that you used before Dodo.
   * The ID is unique in your business, thus the list has zero or one grant.
   */
  external_license_id?: string;
}

export interface GrantFulfillLicenseKeyParams {
  /**
   * The license key value to deliver to the customer.
   */
  key: string;

  /**
   * Per-key activation limit. Defaults to the entitlement's license-key
   * configuration.
   */
  activations_limit?: number | null;

  /**
   * When the key expires. Defaults to the duration in the entitlement's license-key
   * configuration.
   */
  expires_at?: string | null;
}

export declare namespace Grants {
  export {
    type EntitlementGrant as EntitlementGrant,
    type LicenseKeyGrant as LicenseKeyGrant,
    type EntitlementGrantsDefaultPageNumberPagination as EntitlementGrantsDefaultPageNumberPagination,
    type GrantListParams as GrantListParams,
    type GrantCreateParams as GrantCreateParams,
    type GrantUpdateParams as GrantUpdateParams,
    type GrantRevokeParams as GrantRevokeParams,
    type GrantListAllParams as GrantListAllParams,
    type GrantFulfillLicenseKeyParams as GrantFulfillLicenseKeyParams,
  };
}
