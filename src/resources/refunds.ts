// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as MiscAPI from './misc';
import * as PaymentsAPI from './payments';
import { RefundListItemsDefaultPageNumberPagination } from './payments';
import { APIPromise } from '../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Refunds extends APIResource {
  /**
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const refundListItem of client.refunds.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: RefundListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<RefundListItemsDefaultPageNumberPagination, PaymentsAPI.RefundListItem> {
    return this._client.getAPIList('/refunds', DefaultPageNumberPagination<PaymentsAPI.RefundListItem>, {
      query,
      ...options,
    });
  }

  /**
   * @example
   * ```ts
   * const refund = await client.refunds.create({
   *   payment_id: 'payment_id',
   * });
   * ```
   */
  create(body: RefundCreateParams, options?: RequestOptions): APIPromise<Refund> {
    return this._client.post('/refunds', { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const refund = await client.refunds.retrieve(
   *   'ref_F0gZetLvTxxBrMU2CZcmy',
   * );
   * ```
   */
  retrieve(refundID: string, options?: RequestOptions): APIPromise<Refund> {
    return this._client.get(path`/refunds/${refundID}`, options);
  }
}

export interface Refund {
  /**
   * Brand id this refund belongs to
   */
  brand_id: string;

  /**
   * The unique identifier of the business issuing the refund.
   */
  business_id: string;

  /**
   * The timestamp of when the refund was created in UTC.
   */
  created_at: string;

  /**
   * Details about the customer for this refund (from the associated payment)
   */
  customer: PaymentsAPI.CustomerLimitedDetails;

  /**
   * If true the refund is a partial refund
   */
  is_partial: boolean;

  /**
   * True when Dodo Payments made this refund automatically because of an Ethoca
   * alert on the payment. An Ethoca alert refund is always a full refund.
   */
  is_refunded_by_ethoca: boolean;

  /**
   * Additional metadata stored with the refund.
   */
  metadata: MiscAPI.Metadata;

  /**
   * The unique identifier of the payment associated with the refund.
   */
  payment_id: string;

  /**
   * The unique identifier of the refund.
   */
  refund_id: string;

  /**
   * The current status of the refund.
   */
  status: RefundStatus;

  /**
   * The refunded amount.
   */
  amount?: number | null;

  /**
   * The currency of the refund, represented as an ISO 4217 currency code.
   */
  currency?: MiscAPI.Currency | null;

  /**
   * The reference number that the card network or the bank gives to the refund. The
   * customer can give this number to their bank to trace the refund. It is null
   * until the reference is available.
   */
  network_reference?: string | null;

  /**
   * The kind of `network_reference`: ARN, STAN or RRN.
   */
  network_reference_type?: RefundNetworkReferenceType | null;

  /**
   * The time in UTC when `network_reference` became available. It is null when the
   * reference is not available, or when it became available before this field
   * existed.
   */
  network_reference_updated_at?: string | null;

  /**
   * The reason provided for the refund, if any. Optional.
   */
  reason?: string | null;
}

/**
 * The kind of reference number that the card network or the bank gives to a
 * refund.
 */
export type RefundNetworkReferenceType =
  'acquirer_reference_number' | 'system_trace_audit_number' | 'retrieval_reference_number' | 'other';

export type RefundStatus = 'succeeded' | 'failed' | 'pending' | 'review';

export interface RefundListParams extends DefaultPageNumberPaginationParams {
  /**
   * Get events after this created time
   */
  created_at_gte?: string;

  /**
   * Get events created before this time
   */
  created_at_lte?: string;

  /**
   * Filter by customer_id
   */
  customer_id?: string;

  /**
   * Filter by status
   */
  status?: 'succeeded' | 'failed' | 'pending' | 'review';

  /**
   * Filter by subscription id
   */
  subscription_id?: string;
}

export interface RefundCreateParams {
  /**
   * The unique identifier of the payment to be refunded.
   */
  payment_id: string;

  /**
   * The currency of every `items[].amount`. It must be the currency the customer
   * paid in. Without it, the amounts are in the settlement currency.
   */
  currency?: MiscAPI.Currency | null;

  /**
   * Partially Refund an Individual Item
   */
  items?: Array<RefundCreateParams.Item> | null;

  /**
   * Additional metadata associated with the refund.
   */
  metadata?: MiscAPI.Metadata;

  /**
   * The reason for the refund, if any. Maximum length is 3000 characters. Optional.
   */
  reason?: string | null;
}

export namespace RefundCreateParams {
  export interface Item {
    /**
     * The id of the item (i.e. `product_id` or `addon_id`)
     */
    item_id: string;

    /**
     * The amount to refund, in the smallest unit of the request `currency`. Without
     * `currency`, the amount is in the settlement currency. If null, the whole item is
     * refunded.
     */
    amount?: number | null;

    /**
     * Specify if tax is inclusive of the refund. Default true.
     */
    tax_inclusive?: boolean;
  }
}

export declare namespace Refunds {
  export {
    type Refund as Refund,
    type RefundNetworkReferenceType as RefundNetworkReferenceType,
    type RefundStatus as RefundStatus,
    type RefundListParams as RefundListParams,
    type RefundCreateParams as RefundCreateParams,
  };
}

export { type RefundListItemsDefaultPageNumberPagination };
