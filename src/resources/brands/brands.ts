// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as PoliciesAPI from './policies';
import { BrandPolicies, Policies, PolicyUpdateParams } from './policies';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Brands extends APIResource {
  policies: PoliciesAPI.Policies = new PoliciesAPI.Policies(this._client);

  /**
   * @example
   * ```ts
   * const brands = await client.brands.list();
   * ```
   */
  list(
    query: BrandListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BrandListResponse> {
    return this._client.get('/brands', { query, ...options });
  }

  /**
   * @example
   * ```ts
   * const brand = await client.brands.create();
   * ```
   */
  create(body: BrandCreateParams, options?: RequestOptions): APIPromise<Brand> {
    return this._client.post('/brands', { body, ...options });
  }

  /**
   * Thin handler just calls `get_brand` and wraps in `Json(...)`
   *
   * @example
   * ```ts
   * const brand = await client.brands.retrieve(
   *   'brnd_8dFiAW42v28JzhlVSocjq',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<Brand> {
    return this._client.get(path`/brands/${id}`, options);
  }

  /**
   * @example
   * ```ts
   * const brand = await client.brands.update(
   *   'brnd_8dFiAW42v28JzhlVSocjq',
   * );
   * ```
   */
  update(id: string, body: BrandUpdateParams, options?: RequestOptions): APIPromise<Brand> {
    return this._client.patch(path`/brands/${id}`, { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const response = await client.brands.updateImages(
   *   'brnd_8dFiAW42v28JzhlVSocjq',
   * );
   * ```
   */
  updateImages(id: string, options?: RequestOptions): APIPromise<BrandUpdateImagesResponse> {
    return this._client.put(path`/brands/${id}/images`, options);
  }

  /**
   * Archive a brand. Its products, live subscriptions, product collections, and
   * active website domains move to the `move_products_to` brand. Archive is
   * permanent.
   *
   * @example
   * ```ts
   * const response = await client.brands.archive(
   *   'brnd_8dFiAW42v28JzhlVSocjq',
   * );
   * ```
   */
  archive(id: string, body: BrandArchiveParams, options?: RequestOptions): APIPromise<BrandArchiveResponse> {
    return this._client.post(path`/brands/${id}/archive`, { body, ...options });
  }
}

export interface Brand {
  brand_id: string;

  business_id: string;

  enabled: boolean;

  statement_descriptor: string;

  verification_enabled: boolean;

  verification_status: 'Success' | 'Fail' | 'Review' | 'Hold';

  /**
   * Time the brand was archived. Null for an active brand.
   */
  archived_at?: string | null;

  description?: string | null;

  image?: string | null;

  name?: string | null;

  /**
   * Incase the brand verification fails or is put on hold
   */
  reason_for_hold?: string | null;

  support_email?: string | null;

  url?: string | null;
}

export interface BrandListResponse {
  /**
   * List of brands for this business
   */
  items: Array<Brand>;

  /**
   * The active website domains of the business, the oldest first. The `brand_id` of
   * each domain is its brand, and the business id is the primary brand. The response
   * does not have this field while website approval is not available.
   */
  website_domains?: Array<BrandListResponse.WebsiteDomain>;
}

export namespace BrandListResponse {
  export interface WebsiteDomain {
    /**
     * False when the reviewer failed the domain with no appeal.
     */
    appeal_allowed: boolean;

    /**
     * The brand of the domain. The business id is the primary brand.
     */
    brand_id: string;

    /**
     * True when the merchant can send an appeal now. A domain gets one appeal.
     */
    can_appeal: boolean;

    /**
     * True when the reviewer lets the merchant change this on hold or failed domain
     * and submit it again. The merchant deletes it and adds the changed domain, which
     * gets a new review.
     */
    can_resubmit: boolean;

    created_at: string;

    /**
     * The normalized name, for example `cakecoco.com`.
     */
    domain_name: string;

    /**
     * True when a shared host, for example `vercel.app`, gives the domain. The
     * approval applies only to this host.
     */
    shared_host: boolean;

    /**
     * The review state of a website domain. The order matches the Postgres enum.
     */
    status: 'draft' | 'under_review' | 'on_hold' | 'approved' | 'failed';

    /**
     * The pages that the merchant sent, the oldest first, for example
     * `https://cakecoco.com/pricing`. The review is for the full host. Empty for a
     * domain that Dodo Payments found in earlier payments, and for a domain that is
     * older than this field.
     */
    submitted_urls: Array<string>;

    website_domain_id: string;

    /**
     * The last appeal of the domain. Null when the domain has no appeal, and after a
     * reviewer reopened the domain.
     */
    appeal?: WebsiteDomain.Appeal | null;

    /**
     * The reason of a failed review.
     */
    failure_reason?: string | null;

    /**
     * The reason of an on hold domain. The merchant answers the request for
     * information.
     */
    hold_reason?: string | null;
  }

  export namespace WebsiteDomain {
    /**
     * The last appeal of the domain. Null when the domain has no appeal, and after a
     * reviewer reopened the domain.
     */
    export interface Appeal {
      /**
       * What the merchant changed after the failed review.
       */
      note: string;

      sent_at: string;

      status: 'pending' | 'approved' | 'rejected';

      /**
       * Null while the appeal waits for a review.
       */
      decided_at?: string | null;

      /**
       * A page of the domain that shows the change.
       */
      url?: string | null;
    }
  }
}

export interface BrandArchiveResponse {
  /**
   * Time the brand was archived.
   */
  archived_at: string;

  /**
   * The archived brand.
   */
  brand_id: string;

  /**
   * Count of product collections moved to the target brand.
   */
  collections_moved: number;

  /**
   * Count of products moved to the target brand.
   */
  products_moved: number;

  /**
   * Count of live subscriptions moved to the target brand.
   */
  subscriptions_moved: number;

  /**
   * The number of active website domains that moved to the target brand.
   */
  website_domains_moved: number;

  /**
   * Brand that received the moved records. Null when no target was given.
   */
  moved_to_brand_id?: string | null;
}

export interface BrandUpdateImagesResponse {
  /**
   * UUID that will be used as the image identifier/key suffix
   */
  image_id: string;

  /**
   * Presigned URL to upload the image
   */
  url: string;
}

export interface BrandListParams {
  /**
   * Set to true to also list archived brands. Default false.
   */
  include_archived?: boolean;
}

export interface BrandCreateParams {
  description?: string | null;

  name?: string | null;

  statement_descriptor?: string | null;

  support_email?: string | null;

  url?: string | null;
}

export interface BrandUpdateParams {
  description?: string | null;

  /**
   * The UUID you got back from the presigned‐upload call
   */
  image_id?: string | null;

  name?: string | null;

  statement_descriptor?: string | null;

  support_email?: string | null;

  url?: string | null;
}

export interface BrandArchiveParams {
  /**
   * The brand that gets the products, the live subscriptions, the product
   * collections and the active website domains of the brand that you archive. It
   * must be a brand of the same business, and it must not be archived. The primary
   * brand (its brand id is the business id) is a valid target. Omit this field only
   * when the brand has none of these records.
   */
  move_products_to?: string | null;
}

Brands.Policies = Policies;

export declare namespace Brands {
  export {
    type Brand as Brand,
    type BrandListResponse as BrandListResponse,
    type BrandArchiveResponse as BrandArchiveResponse,
    type BrandUpdateImagesResponse as BrandUpdateImagesResponse,
    type BrandListParams as BrandListParams,
    type BrandCreateParams as BrandCreateParams,
    type BrandUpdateParams as BrandUpdateParams,
    type BrandArchiveParams as BrandArchiveParams,
  };

  export {
    Policies as Policies,
    type BrandPolicies as BrandPolicies,
    type PolicyUpdateParams as PolicyUpdateParams,
  };
}
