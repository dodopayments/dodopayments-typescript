// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Policies extends APIResource {
  /**
   * Get the current policy links of a brand.
   *
   * @example
   * ```ts
   * const brandPolicies = await client.brands.policies.retrieve(
   *   'brnd_8dFiAW42v28JzhlVSocjq',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<BrandPolicies> {
    return this._client.get(path`/brands/${id}/policies`, options);
  }

  /**
   * Add a version of the policy links of a brand. The checkout shows these links
   * when the session has `require_terms_acceptance`. A request equal to the current
   * links adds no version.
   *
   * @example
   * ```ts
   * const brandPolicies = await client.brands.policies.update(
   *   'brnd_8dFiAW42v28JzhlVSocjq',
   *   { terms_of_service: 'terms_of_service' },
   * );
   * ```
   */
  update(id: string, body: PolicyUpdateParams, options?: RequestOptions): APIPromise<BrandPolicies> {
    return this._client.put(path`/brands/${id}/policies`, { body, ...options });
  }
}

/**
 * The current version of the policy links of a brand.
 */
export interface BrandPolicies {
  /**
   * The brand of the links. The business id is the primary brand.
   */
  brand_id: string;

  /**
   * The policy links of one version.
   */
  policies: BrandPolicies.Policies;

  /**
   * The time when this version was added.
   */
  updated_at: string;
}

export namespace BrandPolicies {
  /**
   * The policy links of one version.
   */
  export interface Policies {
    terms_of_service: string;

    privacy_policy?: string | null;

    refund_policy?: string | null;
  }
}

export interface PolicyUpdateParams {
  /**
   * URL of the Terms of Service page. Only http and https URLs are valid.
   */
  terms_of_service: string;

  /**
   * URL of the Privacy Policy page. Only http and https URLs are valid. An empty
   * value is no link.
   */
  privacy_policy?: string | null;

  /**
   * URL of the Refund Policy page. Only http and https URLs are valid. An empty
   * value is no link.
   */
  refund_policy?: string | null;
}

export declare namespace Policies {
  export { type BrandPolicies as BrandPolicies, type PolicyUpdateParams as PolicyUpdateParams };
}
