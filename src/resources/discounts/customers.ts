// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Customers extends APIResource {
  /**
   * GET /discounts/{discount_id}/customers
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const discountCustomer of client.discounts.customers.list(
   *   'discount_id',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    discountID: string,
    query: CustomerListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DiscountCustomersDefaultPageNumberPagination, DiscountCustomer> {
    return this._client.getAPIList(
      path`/discounts/${discountID}/customers`,
      DefaultPageNumberPagination<DiscountCustomer>,
      { query, ...options },
    );
  }

  /**
   * Idempotently attaches customers to a discount's allowlist (backs
   * `customer_eligibility = 'specific'`). All `customer_ids` must already exist in
   * the caller's business; unknown/foreign ids reject the whole request with 422.
   *
   * @example
   * ```ts
   * const response = await client.discounts.customers.attach(
   *   'discount_id',
   *   { customer_ids: ['string'] },
   * );
   * ```
   */
  attach(
    discountID: string,
    body: CustomerAttachParams,
    options?: RequestOptions,
  ): APIPromise<CustomerAttachResponse> {
    return this._client.post(path`/discounts/${discountID}/customers`, { body, ...options });
  }

  /**
   * DELETE /discounts/{discount_id}/customers/{customer_id}
   *
   * @example
   * ```ts
   * await client.discounts.customers.detach('customer_id', {
   *   discount_id: 'discount_id',
   * });
   * ```
   */
  detach(customerID: string, params: CustomerDetachParams, options?: RequestOptions): APIPromise<void> {
    const { discount_id } = params;
    return this._client.delete(path`/discounts/${discount_id}/customers/${customerID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type DiscountCustomersDefaultPageNumberPagination = DefaultPageNumberPagination<DiscountCustomer>;

export interface DiscountCustomer {
  customer_id: string;
}

export interface CustomerAttachResponse {
  items: Array<DiscountCustomer>;
}

export interface CustomerListParams extends DefaultPageNumberPaginationParams {}

export interface CustomerAttachParams {
  /**
   * Customer IDs to attach (1..=1000). All must exist in the caller's business.
   */
  customer_ids: Array<string>;
}

export interface CustomerDetachParams {
  /**
   * Discount Id
   */
  discount_id: string;
}

export declare namespace Customers {
  export {
    type DiscountCustomer as DiscountCustomer,
    type CustomerAttachResponse as CustomerAttachResponse,
    type DiscountCustomersDefaultPageNumberPagination as DiscountCustomersDefaultPageNumberPagination,
    type CustomerListParams as CustomerListParams,
    type CustomerAttachParams as CustomerAttachParams,
    type CustomerDetachParams as CustomerDetachParams,
  };
}
