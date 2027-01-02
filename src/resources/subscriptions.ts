// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as SubscriptionsAPI from './subscriptions';
import * as MiscAPI from './misc';
import * as PaymentsAPI from './payments';
import * as AddonsAPI from './addons/addons';
import * as CreditEntitlementsAPI from './credit-entitlements/credit-entitlements';
import * as DiscountsAPI from './discounts/discounts';
import * as InvoicesAPI from './invoices/invoices';
import { APIPromise } from '../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Subscriptions extends APIResource {
  /**
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const subscriptionListResponse of client.subscriptions.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: SubscriptionListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<SubscriptionListResponsesDefaultPageNumberPagination, SubscriptionListResponse> {
    return this._client.getAPIList('/subscriptions', DefaultPageNumberPagination<SubscriptionListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * @deprecated
   */
  create(body: SubscriptionCreateParams, options?: RequestOptions): APIPromise<SubscriptionCreateResponse> {
    return this._client.post('/subscriptions', { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const subscription = await client.subscriptions.retrieve(
   *   'sub_Iuaq622bbmmfOGrVTqdXv',
   * );
   * ```
   */
  retrieve(
    subscriptionID: string,
    query: SubscriptionRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Subscription> {
    return this._client.get(path`/subscriptions/${subscriptionID}`, { query, ...options });
  }

  /**
   * @example
   * ```ts
   * const subscription = await client.subscriptions.update(
   *   'sub_Iuaq622bbmmfOGrVTqdXv',
   * );
   * ```
   */
  update(
    subscriptionID: string,
    body: SubscriptionUpdateParams,
    options?: RequestOptions,
  ): APIPromise<Subscription> {
    return this._client.patch(path`/subscriptions/${subscriptionID}`, { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const response = await client.subscriptions.charge(
   *   'sub_Iuaq622bbmmfOGrVTqdXv',
   *   { product_price: 0 },
   * );
   * ```
   */
  charge(
    subscriptionID: string,
    body: SubscriptionChargeParams,
    options?: RequestOptions,
  ): APIPromise<SubscriptionChargeResponse> {
    return this._client.post(path`/subscriptions/${subscriptionID}/charge`, { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const response = await client.subscriptions.changePlan(
   *   'sub_Iuaq622bbmmfOGrVTqdXv',
   *   {
   *     product_id: 'product_id',
   *     proration_billing_mode: 'prorated_immediately',
   *     quantity: 0,
   *   },
   * );
   * ```
   */
  changePlan(
    subscriptionID: string,
    body: SubscriptionChangePlanParams,
    options?: RequestOptions,
  ): APIPromise<SubscriptionChangePlanResponse> {
    return this._client.post(path`/subscriptions/${subscriptionID}/change-plan`, { body, ...options });
  }

  /**
   * Get detailed usage history for a subscription that includes usage-based billing
   * (metered components). This endpoint provides insights into customer usage
   * patterns and billing calculations over time.
   *
   * ## What You'll Get:
   *
   * - **Billing periods**: Each item represents a billing cycle with start and end
   *   dates
   * - **Meter usage**: Detailed breakdown of usage for each meter configured on the
   *   subscription
   * - **Usage calculations**: Total units consumed, free threshold units, and
   *   chargeable units
   * - **Historical tracking**: Complete audit trail of usage-based charges
   *
   * ## Use Cases:
   *
   * - **Customer support**: Investigate billing questions and usage discrepancies
   * - **Usage analytics**: Analyze customer consumption patterns over time
   * - **Billing transparency**: Provide customers with detailed usage breakdowns
   * - **Revenue optimization**: Identify usage trends to optimize pricing strategies
   *
   * ## Filtering Options:
   *
   * - **Date range filtering**: Get usage history for specific time periods
   * - **Meter-specific filtering**: Focus on usage for a particular meter
   * - **Pagination**: Navigate through large usage histories efficiently
   *
   * ## Important Notes:
   *
   * - Only returns data for subscriptions with usage-based (metered) components
   * - Usage history is organized by billing periods (subscription cycles)
   * - Free threshold units are calculated and displayed separately from chargeable
   *   units
   * - Historical data is preserved even if meter configurations change
   *
   * ## Example Query Patterns:
   *
   * - Get last 3 months:
   *   `?start_date=2024-01-01T00:00:00Z&end_date=2024-03-31T23:59:59Z`
   * - Filter by meter: `?meter_id=mtr_api_requests`
   * - Paginate results: `?page_size=20&page_number=1`
   * - Recent usage: `?start_date=2024-03-01T00:00:00Z` (from March 1st to now)
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const subscriptionRetrieveUsageHistoryResponse of client.subscriptions.retrieveUsageHistory(
   *   'sub_Iuaq622bbmmfOGrVTqdXv',
   * )) {
   *   // ...
   * }
   * ```
   */
  retrieveUsageHistory(
    subscriptionID: string,
    query: SubscriptionRetrieveUsageHistoryParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<
    SubscriptionRetrieveUsageHistoryResponsesDefaultPageNumberPagination,
    SubscriptionRetrieveUsageHistoryResponse
  > {
    return this._client.getAPIList(
      path`/subscriptions/${subscriptionID}/usage-history`,
      DefaultPageNumberPagination<SubscriptionRetrieveUsageHistoryResponse>,
      { query, ...options },
    );
  }

  /**
   * For an invoice-led subscription, billing charges the open invoices after the
   * change, so the response has no payment.
   *
   * @example
   * ```ts
   * const response =
   *   await client.subscriptions.updatePaymentMethod(
   *     'sub_Iuaq622bbmmfOGrVTqdXv',
   *     { payment_method: { type: 'new' } },
   *   );
   * ```
   */
  updatePaymentMethod(
    subscriptionID: string,
    params: SubscriptionUpdatePaymentMethodParams,
    options?: RequestOptions,
  ): APIPromise<SubscriptionUpdatePaymentMethodResponse> {
    const { payment_method } = params;
    return this._client.post(path`/subscriptions/${subscriptionID}/update-payment-method`, {
      body: payment_method,
      ...options,
    });
  }

  /**
   * @example
   * ```ts
   * const response =
   *   await client.subscriptions.previewChangePlan(
   *     'sub_Iuaq622bbmmfOGrVTqdXv',
   *     {
   *       product_id: 'product_id',
   *       proration_billing_mode: 'prorated_immediately',
   *       quantity: 0,
   *     },
   *   );
   * ```
   */
  previewChangePlan(
    subscriptionID: string,
    body: SubscriptionPreviewChangePlanParams,
    options?: RequestOptions,
  ): APIPromise<SubscriptionPreviewChangePlanResponse> {
    return this._client.post(path`/subscriptions/${subscriptionID}/change-plan/preview`, {
      body,
      ...options,
    });
  }

  /**
   * @example
   * ```ts
   * const response =
   *   await client.subscriptions.retrieveCreditUsage(
   *     'sub_Iuaq622bbmmfOGrVTqdXv',
   *   );
   * ```
   */
  retrieveCreditUsage(
    subscriptionID: string,
    options?: RequestOptions,
  ): APIPromise<SubscriptionRetrieveCreditUsageResponse> {
    return this._client.get(path`/subscriptions/${subscriptionID}/credit-usage`, options);
  }

  /**
   * @example
   * ```ts
   * await client.subscriptions.cancelChangePlan(
   *   'sub_Iuaq622bbmmfOGrVTqdXv',
   * );
   * ```
   */
  cancelChangePlan(subscriptionID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/subscriptions/${subscriptionID}/change-plan/scheduled`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Prices the next cycle invoice of an invoice-led subscription. The invoice ID in
   * the response is not stored, so the response has no allowed actions and no
   * editable fields.
   *
   * @example
   * ```ts
   * const invoice =
   *   await client.subscriptions.retrieveUpcomingInvoice(
   *     'subscription_id',
   *   );
   * ```
   */
  retrieveUpcomingInvoice(subscriptionID: string, options?: RequestOptions): APIPromise<InvoicesAPI.Invoice> {
    return this._client.get(path`/subscriptions/${subscriptionID}/upcoming-invoice`, options);
  }

  /**
   * Creates an invoice-led subscription and a first invoice for the trial. A free
   * trial gets a paid $0 invoice. A paid trial gets an open invoice for the trial
   * fee, and the subscription starts when the customer pays it. The first invoice
   * after the trial bills the full price at `trial_ends_at`.
   *
   * @example
   * ```ts
   * const response = await client.subscriptions.startTrial({
   *   collection_method: 'auto_charge',
   *   currency: 'AED',
   *   customer_id: 'customer_id',
   *   product_id: 'product_id',
   * });
   * ```
   */
  startTrial(
    params: SubscriptionStartTrialParams,
    options?: RequestOptions,
  ): APIPromise<SubscriptionStartTrialResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/billing/subscriptions', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export type SubscriptionListResponsesDefaultPageNumberPagination =
  DefaultPageNumberPagination<SubscriptionListResponse>;

export type SubscriptionRetrieveUsageHistoryResponsesDefaultPageNumberPagination =
  DefaultPageNumberPagination<SubscriptionRetrieveUsageHistoryResponse>;

/**
 * Response struct representing subscription details
 */
export interface AddonCartResponseItem {
  addon_id: string;

  quantity: number;
}

export interface AttachAddon {
  addon_id: string;

  /**
   * Number of units of this addon.
   */
  quantity: number;
}

export type CancellationFeedback =
  | 'too_expensive'
  | 'missing_features'
  | 'switched_service'
  | 'unused'
  | 'customer_service'
  | 'low_quality'
  | 'too_complex'
  | 'other';

/**
 * Response struct representing credit entitlement cart details for a subscription
 */
export interface CreditEntitlementCartResponse {
  /**
   * Auto top-up settings of this credit entitlement on the subscription.
   */
  auto_top_up: CreditEntitlementsAPI.AutoTopUpResponse;

  credit_entitlement_id: string;

  credit_entitlement_name: string;

  credits_amount: string;

  /**
   * Whether the unused credits expire at the next renewal or plan change
   */
  expires_at_renewal: boolean;

  /**
   * Customer's current overage balance for this entitlement
   */
  overage_balance: string;

  /**
   * Controls how overage is handled at the end of a billing cycle.
   *
   * | Preset                     | Charge at billing | Credits reduce overage | Preserve overage at reset |
   * | -------------------------- | :---------------: | :--------------------: | :-----------------------: |
   * | `forgive_at_reset`         |        No         |           No           |            No             |
   * | `invoice_at_billing`       |        Yes        |           No           |            No             |
   * | `carry_deficit`            |        No         |           No           |            Yes            |
   * | `carry_deficit_auto_repay` |        No         |          Yes           |            Yes            |
   */
  overage_behavior: CreditEntitlementsAPI.CbbOverageBehavior;

  overage_enabled: boolean;

  product_id: string;

  /**
   * Customer's current remaining credit balance for this entitlement
   */
  remaining_balance: string;

  rollover_enabled: boolean;

  /**
   * Unit label for the credit entitlement (e.g., "API Calls", "Tokens")
   */
  unit: string;

  /**
   * True after 3 failed auto top-up refills in sequence. A new payment method or a
   * turn on ends the pause. Only `GET /subscriptions/{subscription_id}` returns it.
   */
  auto_top_up_paused?: boolean | null;

  /**
   * The auto top-up refills of the current billing period that count toward the cap.
   * Only `GET /subscriptions/{subscription_id}` returns it.
   */
  auto_top_up_refills_this_period?: number | null;

  expires_after_days?: number | null;

  low_balance_threshold_percent?: number | null;

  max_rollover_count?: number | null;

  overage_limit?: string | null;

  rollover_percentage?: number | null;

  rollover_timeframe_count?: number | null;

  /**
   * Unit of a duration count (e.g. license-key validity period).
   */
  rollover_timeframe_interval?: TimeInterval | null;
}

/**
 * One block of renewals at the same amount. A new block starts each time a code
 * ends.
 */
export interface FuturePayment {
  /**
   * The amount of each renewal, including tax, in the response currency. A block
   * after a code ends is an estimate: that renewal can round the price again, for
   * example to a charm price.
   */
  amount: number;

  /**
   * The date of the first renewal of the block.
   */
  starts_at: string;

  /**
   * The tax in `amount`. It is an estimate when `amount` is an estimate.
   */
  tax: number;

  /**
   * The number of renewals at this amount. `None` has no end.
   */
  cycles?: number | null;
}

/**
 * Response struct representing usage-based meter cart details for a subscription
 */
export interface MeterCartResponseItem {
  currency: MiscAPI.Currency;

  free_threshold: number;

  measurement_unit: string;

  meter_id: string;

  name: string;

  description?: string | null;

  price_per_unit?: string | null;
}

/**
 * Response struct representing meter-credit entitlement mapping cart details for a
 * subscription
 */
export interface MeterCreditEntitlementCartResponse {
  credit_entitlement_id: string;

  meter_id: string;

  meter_name: string;

  meter_units_per_credit: string;

  product_id: string;
}

export interface OnDemandSubscription {
  /**
   * If set as True, does not perform any charge and only authorizes payment method
   * details for future use.
   */
  mandate_only: boolean;

  /**
   * Whether adaptive currency fees should be included in the product_price (true) or
   * added on top (false). This field is ignored if adaptive pricing is not enabled
   * for the business.
   */
  adaptive_currency_fees_inclusive?: boolean | null;

  /**
   * Optional currency of the product price. If not specified, defaults to the
   * currency of the product.
   */
  product_currency?: MiscAPI.Currency | null;

  /**
   * Optional product description override for billing and line items. If not
   * specified, the stored description of the product will be used.
   */
  product_description?: string | null;

  /**
   * Product price for the initial charge to customer If not specified the stored
   * price of the product will be used Represented in the lowest denomination of the
   * currency (e.g., cents for USD). For example, to charge $1.00, pass `100`.
   */
  product_price?: number | null;
}

export interface ScheduledPlanChange {
  /**
   * The scheduled plan change ID
   */
  id: string;

  /**
   * Addons included in the scheduled change
   */
  addons: Array<ScheduledPlanChange.Addon>;

  /**
   * When this scheduled change was created
   */
  created_at: string;

  /**
   * When the change will be applied
   */
  effective_at: string;

  /**
   * The number of `payment_frequency_interval` units in one billing period of the
   * new plan.
   */
  payment_frequency_count: number;

  /**
   * The time unit of one billing period of the new plan.
   */
  payment_frequency_interval: TimeInterval;

  /**
   * The product ID the subscription will change to
   */
  product_id: string;

  /**
   * Quantity for the new plan
   */
  quantity: number;

  /**
   * The recurring amount of the new plan for one billing period, in the lowest
   * denomination of the subscription `currency`. It includes the quantity, the
   * addons and the discounts at the time of the schedule. It does not include usage
   * charges. When `tax_inclusive` is true, this amount includes the tax. Dodo
   * Payments converts the amount again at the exchange rate on `effective_at`. Thus
   * the charged amount can be different.
   */
  recurring_pre_tax_amount: number;

  /**
   * True when `recurring_pre_tax_amount` includes the tax.
   */
  tax_inclusive: boolean;

  /**
   * Description of the product being changed to
   */
  product_description?: string | null;

  /**
   * Name of the product being changed to
   */
  product_name?: string | null;
}

export namespace ScheduledPlanChange {
  export interface Addon {
    /**
     * The addon ID
     */
    addon_id: string;

    /**
     * Name of the addon
     */
    name: string;

    /**
     * Quantity of the addon
     */
    quantity: number;
  }
}

/**
 * Response struct representing subscription details
 */
export interface Subscription {
  /**
   * Addons associated with this subscription
   */
  addons: Array<AddonCartResponseItem>;

  /**
   * Billing address details for payments
   */
  billing: PaymentsAPI.BillingAddress;

  /**
   * `invoice_led` when invoices bill the subscription. `normal` otherwise.
   */
  billing_mode: 'normal' | 'invoice_led';

  /**
   * Brand id this subscription belongs to
   */
  brand_id: string;

  /**
   * Indicates if the subscription will cancel at the next billing date
   */
  cancel_at_next_billing_date: boolean;

  /**
   * Timestamp when the subscription was created
   */
  created_at: string;

  /**
   * Credit entitlement cart settings for this subscription
   */
  credit_entitlement_cart: Array<CreditEntitlementCartResponse>;

  /**
   * Currency used for the subscription payments
   */
  currency: MiscAPI.Currency;

  /**
   * Customer details associated with the subscription
   */
  customer: PaymentsAPI.CustomerLimitedDetails;

  /**
   * Whether a payment method is on file. False while a card-optional subscription
   * waits for the customer to add one.
   */
  has_payment_method: boolean;

  /**
   * Additional custom data associated with the subscription
   */
  metadata: MiscAPI.Metadata;

  /**
   * Meter credit entitlement cart settings for this subscription
   */
  meter_credit_entitlement_cart: Array<MeterCreditEntitlementCartResponse>;

  /**
   * Meters associated with this subscription (for usage-based billing)
   */
  meters: Array<MeterCartResponseItem>;

  /**
   * Timestamp of the next scheduled billing. Indicates the end of current billing
   * period
   */
  next_billing_date: string;

  /**
   * Wether the subscription is on-demand or not
   */
  on_demand: boolean;

  /**
   * Indicates if the subscription will pause at the next billing date
   */
  pause_at_next_billing_date: boolean;

  /**
   * Number of payment frequency intervals
   */
  payment_frequency_count: number;

  /**
   * Time interval for payment frequency (e.g. month, year)
   */
  payment_frequency_interval: TimeInterval;

  /**
   * Timestamp of the last payment. Indicates the start of current billing period
   */
  previous_billing_date: string;

  /**
   * Identifier of the product associated with this subscription
   */
  product_id: string;

  /**
   * Number of units/items included in the subscription
   */
  quantity: number;

  /**
   * Amount charged before tax for each recurring payment in the currency's smallest
   * unit (cents for USD, yen for JPY, fils for KWD)
   */
  recurring_pre_tax_amount: number;

  /**
   * Current status of the subscription
   */
  status: SubscriptionStatus;

  /**
   * Unique identifier for the subscription
   */
  subscription_id: string;

  /**
   * Number of subscription period intervals
   */
  subscription_period_count: number;

  /**
   * Time interval for the subscription period (e.g. month, year)
   */
  subscription_period_interval: TimeInterval;

  /**
   * Indicates if the recurring_pre_tax_amount is tax inclusive
   */
  tax_inclusive: boolean;

  /**
   * Number of days in the trial period (0 if no trial)
   */
  trial_period_days: number;

  /**
   * The type of the trial. `none` when the subscription has no trial. An imported
   * subscription shows `none`.
   */
  trial_type: TrialType;

  /**
   * Free-text cancellation comment, if any
   */
  cancellation_comment?: string | null;

  /**
   * Customer-supplied churn reason, if any
   */
  cancellation_feedback?: CancellationFeedback | null;

  /**
   * Cancelled timestamp if the subscription is cancelled
   */
  cancelled_at?: string | null;

  /**
   * The caller that cancelled the subscription or scheduled its cancel. `null` when
   * no caller is known, for example when the system cancelled the subscription.
   */
  cancelled_by?: SubscriptionCancelledBy | null;

  /**
   * How an invoice-led subscription collects each invoice. `null` for `normal`.
   */
  collection_method?: InvoicesAPI.CollectionMethod | null;

  /**
   * Customer's responses to custom fields collected during checkout
   */
  custom_field_responses?: Array<PaymentsAPI.CustomFieldResponse> | null;

  /**
   * Business / legal name associated with the tax id (B2B). When set this is used on
   * the invoice in place of the customer's personal name.
   */
  customer_business_name?: string | null;

  /**
   * DEPRECATED: Use discounts[].cycles_remaining instead.
   */
  discount_cycles_remaining?: number | null;

  /**
   * DEPRECATED: Use discounts instead. Returns the first discount's ID if present.
   */
  discount_id?: string | null;

  /**
   * All stacked discounts applied, ordered by position
   */
  discounts?: Array<DiscountsAPI.DiscountDetail> | null;

  /**
   * Timestamp when the subscription will expire
   */
  expires_at?: string | null;

  /**
   * Timestamp when the subscription was paused, if it currently is (or is `OnHold`
   * due to an unresolved pause settlement). `null` otherwise.
   */
  paused_at?: string | null;

  /**
   * Saved payment method id used for recurring charges
   */
  payment_method_id?: string | null;

  /**
   * Days from the invoice date to the due date. `null` for `normal`.
   */
  payment_terms_days?: number | null;

  /**
   * The date of the automatic resume of a paused subscription, or of a scheduled
   * pause. `null` when the subscription has no resume date.
   */
  resumes_at?: string | null;

  /**
   * Scheduled plan change details, if any
   */
  scheduled_change?: ScheduledPlanChange | null;

  /**
   * Tax identifier provided for this subscription (if applicable)
   */
  tax_id?: string | null;

  /**
   * Per-unit trial amount after discounts, snapshotted at subscription creation
   * (price currency minor units, pre-quantity, pre-tax). Null for a free trial or no
   * trial.
   */
  trial_amount?: number | null;

  /**
   * The time when the trial ends. While the trial runs, it is equal to
   * `next_billing_date`. After the trial, it is the start of the first paid billing
   * period, and it does not change. `null` when the subscription has no trial. A
   * trial runs when `status` is `active` and `trial_end` is after the current time.
   */
  trial_end?: string | null;

  /**
   * The time when the trial started. This is the activation time of the
   * subscription. `null` when the subscription has no trial.
   */
  trial_start?: string | null;

  /**
   * When the unbilled usage reaches this amount, Dodo Payments charges the unbilled
   * usage at once. Represented in the lowest denomination of the subscription
   * currency. `null` when the subscription has no usage threshold.
   */
  usage_threshold_amount?: number | null;

  /**
   * The subscription status after a failed threshold payment. `null` when the
   * subscription has no usage threshold.
   */
  usage_threshold_failure_action?: UsageThresholdFailureAction | null;
}

/**
 * The caller that cancelled a subscription or scheduled its cancel.
 */
export interface SubscriptionCancelledBy {
  /**
   * The kind of caller.
   */
  actor_type: 'customer' | 'merchant_user' | 'api_key' | 'dodo_team';

  /**
   * Email of the customer or of the dashboard user. `null` for an API key or the
   * Dodo Payments team.
   */
  email?: string | null;

  /**
   * Name of the customer or of the dashboard user. `null` for an API key or the Dodo
   * Payments team.
   */
  name?: string | null;
}

export type SubscriptionStatus =
  'pending' | 'active' | 'on_hold' | 'paused' | 'cancelled' | 'failed' | 'expired' | 'past_due';

/**
 * Unit of a duration count (e.g. license-key validity period).
 */
export type TimeInterval = 'Day' | 'Week' | 'Month' | 'Year';

/**
 * The type of a trial: no trial, a free trial or a paid trial.
 */
export type TrialType = 'none' | 'free' | 'paid';

export interface UpdateSubscriptionPlanReq {
  /**
   * Unique identifier of the product to subscribe to
   */
  product_id: string;

  /**
   * Proration Billing Mode
   */
  proration_billing_mode:
    | 'prorated_immediately'
    | 'full_immediately'
    | 'difference_immediately'
    | 'do_not_bill'
    | 'prorated_immediately_keep_cycle';

  /**
   * Number of units to subscribe for. Must be at least 1.
   */
  quantity: number;

  /**
   * Whether adaptive currency fees should be included in the price (true) or added
   * on top (false). If not specified, uses the subscription's stored setting.
   */
  adaptive_currency_fees_inclusive?: boolean | null;

  /**
   * Addons for the new plan. Note : Leaving this empty would remove any existing
   * addons
   */
  addons?: Array<AttachAddon> | null;

  /**
   * Cancel the payment link of a pending plan change, so that this change can
   * replace it.
   *
   * The link is cancelled only if the customer has not started to pay. A paid or
   * in-progress payment gives a `409`. A failed cancel gives a `503`, and a retry is
   * safe.
   *
   * The request is validated before the cancel. A later failure, for example an
   * amount below the minimum, leaves the subscription on its current plan with no
   * open link. A retry is safe.
   *
   * The preview route shares this request body and ignores this field.
   */
  cancel_older_payment_link?: boolean;

  /**
   * Replace a scheduled plan change with this one.
   *
   * The scheduled change is cancelled by the transaction that applies this change. A
   * change that never applies leaves the schedule in place.
   *
   * `effective_at: next_billing_date` is allowed. The new schedule then replaces the
   * old one in the request transaction.
   *
   * A pending plan change still gets a `409`. This field does not affect it.
   *
   * The preview route shares this request body, so a preview that sets this field
   * also passes the scheduled-change `409`.
   */
  cancel_scheduled_change_plan?: boolean;

  /**
   * Collect the plan-change amount with a payment link. The customer then pays on a
   * checkout page.
   *
   * The business needs the `allow_plan_change_via_payment_link` capability. The
   * request needs `effective_at: immediately`. The request also needs
   * `on_payment_failure: prevent_change`.
   *
   * The preview route shares this request body and ignores this field.
   */
  collect_via_payment_link?: boolean;

  /**
   * Where a downgrade credit goes. Only invoice-led subscriptions read it. The
   * default is `customer_balance`.
   */
  credit?: 'customer_balance' | 'refund' | null;

  /**
   * @deprecated Use `discount_id` instead.
   */
  discount_code?: string | null;

  /**
   * Stacked discount codes to apply to the new plan. Max 20. Cannot be used together
   * with discount_code. If provided, replaces any existing discount codes. Empty
   * array removes all discounts. If not provided (None), existing discounts with
   * preserve_on_plan_change=true are preserved.
   */
  discount_codes?: Array<string> | null;

  /**
   * When to apply the plan change.
   *
   * - `immediately` (default): Apply the plan change right away
   * - `next_billing_date`: Schedule the change for the next billing date
   */
  effective_at?: 'immediately' | 'next_billing_date';

  /**
   * The invoice of a plan change billed now. Only invoice-led subscriptions read it.
   */
  invoice?: UpdateSubscriptionPlanReq.Invoice | null;

  /**
   * Metadata for the payment. If not passed, the metadata of the subscription will
   * be taken
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * Controls behavior when the plan change payment fails.
   *
   * - `prevent_change`: Keep subscription on current plan until payment succeeds
   * - `apply_change` (default): Apply plan change immediately regardless of payment
   *   outcome
   *
   * With `effective_at: next_billing_date`, the plan change payment replaces the
   * renewal payment. If that payment fails with `prevent_change`, the plan change is
   * cancelled. The subscription then renews on the current plan, with the usual
   * payment retries.
   *
   * If not specified, uses the business-level default setting.
   */
  on_payment_failure?: 'prevent_change' | 'apply_change' | null;

  /**
   * The URL that receives the customer after they pay the payment link. Needs
   * `collect_via_payment_link: true`. Without it, the request gets a `422`. A change
   * that collects no money issues no link and does not use the URL. The preview
   * route validates this field but does not use it.
   *
   * The redirect adds `subscription_id`, `payment_id` and `status`. The `status`
   * value is the status of the plan-change payment. It is not the status of the
   * subscription. When that payment fails, the subscription stays active on its
   * current plan. To try again, call this endpoint again to get a new link. The new
   * plan can apply after the redirect, when the payment webhook arrives.
   */
  return_url?: string | null;
}

export namespace UpdateSubscriptionPlanReq {
  /**
   * The invoice of a plan change billed now. Only invoice-led subscriptions read it.
   */
  export interface Invoice {
    /**
     * The collection method of the invoice. The subscription value applies when
     * absent.
     */
    collection_method?: InvoicesAPI.CollectionMethod | null;

    /**
     * `false` keeps the invoice as a draft for review. Default `true`.
     */
    finalize?: boolean;

    /**
     * The terms of the plan-change invoice. The subscription terms apply when absent.
     */
    payment_terms?: Invoice.DueOnReceipt | Invoice.Net | null;
  }

  export namespace Invoice {
    export interface DueOnReceipt {
      type: 'due_on_receipt';
    }

    export interface Net {
      days: number;

      type: 'net';
    }
  }
}

/**
 * The subscription status after a failed threshold payment. Both values use the
 * current retries and dunning.
 */
export type UsageThresholdFailureAction = 'hold' | 'continue';

export interface SubscriptionCreateResponse {
  /**
   * Addons associated with this subscription
   */
  addons: Array<AddonCartResponseItem>;

  /**
   * Customer details associated with this subscription
   */
  customer: PaymentsAPI.CustomerLimitedDetails;

  /**
   * Additional metadata associated with the subscription
   */
  metadata: MiscAPI.Metadata;

  /**
   * First payment id for the subscription
   */
  payment_id: string;

  /**
   * False when the customer can start this subscription with no card. True for every
   * other subscription.
   */
  payment_method_required: boolean;

  /**
   * Tax will be added to the amount and charged to the customer on each billing
   * cycle
   */
  recurring_pre_tax_amount: number;

  /**
   * Unique identifier for the subscription
   */
  subscription_id: string;

  /**
   * Client secret used to load Dodo checkout SDK NOTE : Dodo checkout SDK will be
   * coming soon
   */
  client_secret?: string | null;

  /**
   * @deprecated Use `discounts` instead.
   */
  discount_id?: string | null;

  /**
   * All stacked discount IDs applied, in order of application
   */
  discount_ids?: Array<string> | null;

  /**
   * Expiry timestamp of the payment link
   */
  expires_on?: string | null;

  /**
   * One time products associated with the purchase of subscription
   */
  one_time_product_cart?: Array<SubscriptionCreateResponse.OneTimeProductCart> | null;

  /**
   * URL to checkout page
   */
  payment_link?: string | null;

  /**
   * Per-unit trial amount after discounts, in the price currency's minor units
   * (pre-quantity, pre-tax). Null for a free trial or no trial.
   */
  trial_amount?: number | null;
}

export namespace SubscriptionCreateResponse {
  export interface OneTimeProductCart {
    product_id: string;

    quantity: number;

    /**
     * The add-ons of this product line. Empty when the line has no add-ons.
     */
    addons?: Array<SubscriptionsAPI.AddonCartResponseItem>;
  }
}

/**
 * Response struct representing subscription details
 */
export interface SubscriptionListResponse {
  /**
   * Billing address details for payments
   */
  billing: PaymentsAPI.BillingAddress;

  /**
   * `invoice_led` when invoices bill the subscription. `normal` otherwise.
   */
  billing_mode: 'normal' | 'invoice_led';

  /**
   * Indicates if the subscription will cancel at the next billing date
   */
  cancel_at_next_billing_date: boolean;

  /**
   * Timestamp when the subscription was created
   */
  created_at: string;

  /**
   * Currency used for the subscription payments
   */
  currency: MiscAPI.Currency;

  /**
   * Customer details associated with the subscription
   */
  customer: PaymentsAPI.CustomerLimitedDetails;

  /**
   * All stacked discounts applied, in order of application
   */
  discounts: Array<SubscriptionListResponse.Discount>;

  /**
   * Whether a payment method is on file. False while a card-optional subscription
   * waits for the customer to add one.
   */
  has_payment_method: boolean;

  /**
   * Additional custom data associated with the subscription
   */
  metadata: MiscAPI.Metadata;

  /**
   * Timestamp of the next scheduled billing. Indicates the end of current billing
   * period
   */
  next_billing_date: string;

  /**
   * Wether the subscription is on-demand or not
   */
  on_demand: boolean;

  /**
   * Indicates if the subscription will pause at the next billing date
   */
  pause_at_next_billing_date: boolean;

  /**
   * Number of payment frequency intervals
   */
  payment_frequency_count: number;

  /**
   * Time interval for payment frequency (e.g. month, year)
   */
  payment_frequency_interval: TimeInterval;

  /**
   * Timestamp of the last payment. Indicates the start of current billing period
   */
  previous_billing_date: string;

  /**
   * Identifier of the product associated with this subscription
   */
  product_id: string;

  /**
   * Number of units/items included in the subscription
   */
  quantity: number;

  /**
   * Amount charged before tax for each recurring payment in the currency's smallest
   * unit (cents for USD, yen for JPY, fils for KWD)
   */
  recurring_pre_tax_amount: number;

  /**
   * Current status of the subscription
   */
  status: SubscriptionStatus;

  /**
   * Unique identifier for the subscription
   */
  subscription_id: string;

  /**
   * Number of subscription period intervals
   */
  subscription_period_count: number;

  /**
   * Time interval for the subscription period (e.g. month, year)
   */
  subscription_period_interval: TimeInterval;

  /**
   * Indicates if the recurring_pre_tax_amount is tax inclusive
   */
  tax_inclusive: boolean;

  /**
   * Number of days in the trial period (0 if no trial)
   */
  trial_period_days: number;

  /**
   * The type of the trial. `none` when the subscription has no trial. An imported
   * subscription shows `none`.
   */
  trial_type: TrialType;

  /**
   * Cancelled timestamp if the subscription is cancelled
   */
  cancelled_at?: string | null;

  /**
   * The caller that cancelled the subscription or scheduled its cancel. `null` when
   * no caller is known, for example when the system cancelled the subscription.
   */
  cancelled_by?: SubscriptionCancelledBy | null;

  /**
   * How an invoice-led subscription collects each invoice. `null` for `normal`.
   */
  collection_method?: InvoicesAPI.CollectionMethod | null;

  /**
   * Business / legal name associated with the tax id (B2B). When set this is used on
   * the invoice in place of the customer's personal name.
   */
  customer_business_name?: string | null;

  /**
   * DEPRECATED: Use discounts[].cycles_remaining instead.
   */
  discount_cycles_remaining?: number | null;

  /**
   * DEPRECATED: Use discounts instead.
   */
  discount_id?: string | null;

  /**
   * Timestamp when the subscription was paused, if it currently is (or is `OnHold`
   * due to an unresolved pause settlement). `null` otherwise.
   */
  paused_at?: string | null;

  /**
   * Saved payment method id used for recurring charges
   */
  payment_method_id?: string | null;

  /**
   * Days from the invoice date to the due date. `null` for `normal`.
   */
  payment_terms_days?: number | null;

  /**
   * Name of the product associated with this subscription
   */
  product_name?: string | null;

  /**
   * The date of the automatic resume of a paused subscription, or of a scheduled
   * pause. `null` when the subscription has no resume date.
   */
  resumes_at?: string | null;

  /**
   * Scheduled plan change details, if any
   */
  scheduled_change?: ScheduledPlanChange | null;

  /**
   * Tax identifier provided for this subscription (if applicable)
   */
  tax_id?: string | null;

  /**
   * Per-unit trial amount after discounts, snapshotted at subscription creation
   * (price currency minor units, pre-quantity, pre-tax). Null for a free trial or no
   * trial.
   */
  trial_amount?: number | null;

  /**
   * The time when the trial ends. While the trial runs, it is equal to
   * `next_billing_date`. After the trial, it is the start of the first paid billing
   * period, and it does not change. `null` when the subscription has no trial. A
   * trial runs when `status` is `active` and `trial_end` is after the current time.
   */
  trial_end?: string | null;

  /**
   * The time when the trial started. This is the activation time of the
   * subscription. `null` when the subscription has no trial.
   */
  trial_start?: string | null;

  /**
   * When the unbilled usage reaches this amount, Dodo Payments charges the unbilled
   * usage at once. Represented in the lowest denomination of the subscription
   * currency. `null` when the subscription has no usage threshold.
   */
  usage_threshold_amount?: number | null;

  /**
   * The subscription status after a failed threshold payment. `null` when the
   * subscription has no usage threshold.
   */
  usage_threshold_failure_action?: UsageThresholdFailureAction | null;
}

export namespace SubscriptionListResponse {
  /**
   * Lightweight discount info for list endpoints. Array order represents position
   * (no explicit position field).
   */
  export interface Discount {
    /**
     * The unique discount ID
     */
    discount_id: string;

    /**
     * Remaining billing cycles for this discount on this subscription
     */
    discount_cycles_remaining?: number | null;
  }
}

/**
 * Handles for a hosted checkout page that settles a plan change.
 *
 * The four fields repeat `UpdatePaymentMethodResponse` and a subset of
 * `CreateSubscriptionResponse`. A shared type would rename the generated SDK types
 * for all three routes, so each route keeps its own.
 */
export interface SubscriptionChangePlanResponse {
  /**
   * Client secret for an embedded checkout.
   */
  client_secret?: string | null;

  /**
   * When the link stops working.
   */
  expires_on?: string | null;

  /**
   * The invoice that bills the plan change. Set only for an invoice-led
   * subscription.
   */
  invoice_id?: string | null;

  /**
   * Id of the payment that settles the plan change.
   */
  payment_id?: string | null;

  /**
   * Checkout page URL. Give this to the customer.
   */
  payment_link?: string | null;

  /**
   * The refund of a downgrade with `credit: refund`.
   */
  refund_id?: string | null;
}

export interface SubscriptionChargeResponse {
  payment_id: string;
}

export interface SubscriptionPreviewChangePlanResponse {
  immediate_charge: SubscriptionPreviewChangePlanResponse.ImmediateCharge;

  /**
   * Response struct representing subscription details
   */
  new_plan: Subscription;

  /**
   * The renewals of the new plan, one item each time a code ends. Absent when the
   * add-on discounts are off.
   */
  future_payments?: Array<FuturePayment> | null;
}

export namespace SubscriptionPreviewChangePlanResponse {
  export interface ImmediateCharge {
    /**
     * When the plan change will be effective
     */
    effective_at: string;

    line_items: Array<ImmediateCharge.Subscription | ImmediateCharge.Addon | ImmediateCharge.Meter>;

    summary: ImmediateCharge.Summary;
  }

  export namespace ImmediateCharge {
    export interface Subscription {
      id: string;

      currency: MiscAPI.Currency;

      product_id: string;

      proration_factor: number;

      quantity: number;

      tax_inclusive: boolean;

      type: 'subscription';

      unit_price: number;

      description?: string | null;

      name?: string | null;

      tax?: number | null;

      tax_rate?: number | null;
    }

    export interface Addon {
      id: string;

      currency: MiscAPI.Currency;

      name: string;

      /**
       * The pricing model of the addon line.
       */
      pricing_model: AddonsAPI.AddonPricingModel;

      proration_factor: number;

      quantity: number;

      /**
       * Represents the different categories of taxation applicable to various products
       * and services.
       */
      tax_category: MiscAPI.TaxCategory;

      tax_inclusive: boolean;

      tax_rate: number;

      type: 'addon';

      unit_price: number;

      description?: string | null;

      /**
       * The amount of the line in `currency` minor units, before `proration_factor`.
       * Like `unit_price`, it includes the tax when `tax_inclusive` is true. `tax` holds
       * the tax of the line. `unit_price` is rounded, so `unit_price` times `quantity`
       * can differ from this value.
       */
      line_total?: number | null;

      /**
       * The tiers that set the line price, in the addon currency. Absent for a flat
       * addon. `unit_price` of a graduated addon is an average.
       */
      price_breakdown?: AddonsAPI.PriceBreakdown | null;

      tax?: number | null;
    }

    export interface Meter {
      id: string;

      chargeable_units: string;

      currency: MiscAPI.Currency;

      free_threshold: number;

      name: string;

      price_per_unit: string;

      subtotal: number;

      tax_inclusive: boolean;

      tax_rate: number;

      type: 'meter';

      units_consumed: string;

      description?: string | null;

      tax?: number | null;
    }

    export interface Summary {
      currency: MiscAPI.Currency;

      /**
       * Net credit movement in the smallest unit of `customer_credits_currency` (e.g.
       * cents). Read `customer_credits_currency` for the currency. It can differ from
       * `currency`. **Negative** – credits were deducted from the customer's balance to
       * offset the charge (typical on upgrades). **Positive** – credits were added to
       * the customer's balance, either from a downgrade proration refund or from
       * topping-up the wallet to meet a gateway minimum-charge threshold. **Zero** – no
       * credit movement occurred.
       */
      customer_credits: number;

      /**
       * This field gives the currency of `customer_credits`. The credit wallet uses the
       * subscription currency.
       */
      customer_credits_currency: MiscAPI.Currency;

      settlement_amount: number;

      settlement_currency: MiscAPI.Currency;

      total_amount: number;

      settlement_tax?: number | null;

      tax?: number | null;
    }
  }
}

/**
 * Credit usage status for all entitlements linked to a subscription
 */
export interface SubscriptionRetrieveCreditUsageResponse {
  items: Array<SubscriptionRetrieveCreditUsageResponse.Item>;

  subscription_id: string;
}

export namespace SubscriptionRetrieveCreditUsageResponse {
  /**
   * Per-entitlement credit usage status for a subscription
   */
  export interface Item {
    /**
     * Customer's current credit balance for this entitlement (customer-wide)
     */
    balance: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    /**
     * True if overage has reached or exceeded the limit. When true, further deductions
     * that would increase overage will fail.
     */
    limit_reached: boolean;

    /**
     * Current overage amount accrued (customer-wide)
     */
    overage: string;

    /**
     * Whether overage is enabled for this entitlement on this subscription
     */
    overage_enabled: boolean;

    /**
     * Unit label for the credit entitlement (e.g. "API Calls", "Tokens")
     */
    unit: string;

    /**
     * Maximum allowed overage before deductions are blocked. None means unlimited
     * overage (when overage_enabled is true).
     */
    overage_limit?: string | null;

    /**
     * How much more overage can accumulate before being blocked. None if overage is
     * not enabled or there is no limit (unlimited). A value of 0 means the next
     * deduction that increases overage will be blocked.
     */
    remaining_headroom?: string | null;
  }
}

export interface SubscriptionRetrieveUsageHistoryResponse {
  /**
   * End date of the billing period
   */
  end_date: string;

  /**
   * List of meters and their usage for this billing period
   */
  meters: Array<SubscriptionRetrieveUsageHistoryResponse.Meter>;

  /**
   * Start date of the billing period
   */
  start_date: string;
}

export namespace SubscriptionRetrieveUsageHistoryResponse {
  export interface Meter {
    /**
     * Meter identifier
     */
    id: string;

    /**
     * Chargeable units (after free threshold) as string for precision
     */
    chargeable_units: string;

    /**
     * Total units consumed as string for precision
     */
    consumed_units: string;

    /**
     * Currency for the price per unit
     */
    currency: MiscAPI.Currency;

    /**
     * Free threshold units for this meter
     */
    free_threshold: number;

    /**
     * Meter name
     */
    name: string;

    /**
     * Price per unit in string format for precision
     */
    price_per_unit: string;

    /**
     * Total price charged for this meter in the currency's smallest unit (cents for
     * USD, yen for JPY, fils for KWD)
     */
    total_price: number;
  }
}

export interface SubscriptionStartTrialResponse {
  /**
   * The first invoice. It covers the trial.
   */
  invoice_id: string;

  subscription_id: string;

  /**
   * The first invoice after the trial bills at this time.
   */
  trial_ends_at: string;
}

export interface SubscriptionUpdatePaymentMethodResponse {
  client_secret?: string | null;

  expires_on?: string | null;

  payment_id?: string | null;

  payment_link?: string | null;
}

export interface SubscriptionListParams extends DefaultPageNumberPaginationParams {
  /**
   * Filter by the billing country. Each subscription in the list has one of these
   * countries.
   */
  billing_country?: Array<
    | 'AF'
    | 'AX'
    | 'AL'
    | 'DZ'
    | 'AS'
    | 'AD'
    | 'AO'
    | 'AI'
    | 'AQ'
    | 'AG'
    | 'AR'
    | 'AM'
    | 'AW'
    | 'AU'
    | 'AT'
    | 'AZ'
    | 'BS'
    | 'BH'
    | 'BD'
    | 'BB'
    | 'BY'
    | 'BE'
    | 'BZ'
    | 'BJ'
    | 'BM'
    | 'BT'
    | 'BO'
    | 'BQ'
    | 'BA'
    | 'BW'
    | 'BV'
    | 'BR'
    | 'IO'
    | 'BN'
    | 'BG'
    | 'BF'
    | 'BI'
    | 'KH'
    | 'CM'
    | 'CA'
    | 'CV'
    | 'KY'
    | 'CF'
    | 'TD'
    | 'CL'
    | 'CN'
    | 'CX'
    | 'CC'
    | 'CO'
    | 'KM'
    | 'CG'
    | 'CD'
    | 'CK'
    | 'CR'
    | 'CI'
    | 'HR'
    | 'CU'
    | 'CW'
    | 'CY'
    | 'CZ'
    | 'DK'
    | 'DJ'
    | 'DM'
    | 'DO'
    | 'EC'
    | 'EG'
    | 'SV'
    | 'GQ'
    | 'ER'
    | 'EE'
    | 'ET'
    | 'FK'
    | 'FO'
    | 'FJ'
    | 'FI'
    | 'FR'
    | 'GF'
    | 'PF'
    | 'TF'
    | 'GA'
    | 'GM'
    | 'GE'
    | 'DE'
    | 'GH'
    | 'GI'
    | 'GR'
    | 'GL'
    | 'GD'
    | 'GP'
    | 'GU'
    | 'GT'
    | 'GG'
    | 'GN'
    | 'GW'
    | 'GY'
    | 'HT'
    | 'HM'
    | 'VA'
    | 'HN'
    | 'HK'
    | 'HU'
    | 'IS'
    | 'IN'
    | 'ID'
    | 'IR'
    | 'IQ'
    | 'IE'
    | 'IM'
    | 'IL'
    | 'IT'
    | 'JM'
    | 'JP'
    | 'JE'
    | 'JO'
    | 'KZ'
    | 'KE'
    | 'KI'
    | 'KP'
    | 'KR'
    | 'KW'
    | 'KG'
    | 'LA'
    | 'LV'
    | 'LB'
    | 'LS'
    | 'LR'
    | 'LY'
    | 'LI'
    | 'LT'
    | 'LU'
    | 'MO'
    | 'MK'
    | 'MG'
    | 'MW'
    | 'MY'
    | 'MV'
    | 'ML'
    | 'MT'
    | 'MH'
    | 'MQ'
    | 'MR'
    | 'MU'
    | 'YT'
    | 'MX'
    | 'FM'
    | 'MD'
    | 'MC'
    | 'MN'
    | 'ME'
    | 'MS'
    | 'MA'
    | 'MZ'
    | 'MM'
    | 'NA'
    | 'NR'
    | 'NP'
    | 'NL'
    | 'NC'
    | 'NZ'
    | 'NI'
    | 'NE'
    | 'NG'
    | 'NU'
    | 'NF'
    | 'MP'
    | 'NO'
    | 'OM'
    | 'PK'
    | 'PW'
    | 'PS'
    | 'PA'
    | 'PG'
    | 'PY'
    | 'PE'
    | 'PH'
    | 'PN'
    | 'PL'
    | 'PT'
    | 'PR'
    | 'QA'
    | 'RE'
    | 'RO'
    | 'RU'
    | 'RW'
    | 'BL'
    | 'SH'
    | 'KN'
    | 'LC'
    | 'MF'
    | 'PM'
    | 'VC'
    | 'WS'
    | 'SM'
    | 'ST'
    | 'SA'
    | 'SN'
    | 'RS'
    | 'SC'
    | 'SL'
    | 'SG'
    | 'SX'
    | 'SK'
    | 'SI'
    | 'SB'
    | 'SO'
    | 'ZA'
    | 'GS'
    | 'SS'
    | 'ES'
    | 'LK'
    | 'SD'
    | 'SR'
    | 'SJ'
    | 'SZ'
    | 'SE'
    | 'CH'
    | 'SY'
    | 'TW'
    | 'TJ'
    | 'TZ'
    | 'TH'
    | 'TL'
    | 'TG'
    | 'TK'
    | 'TO'
    | 'TT'
    | 'TN'
    | 'TR'
    | 'TM'
    | 'TC'
    | 'TV'
    | 'UG'
    | 'UA'
    | 'AE'
    | 'GB'
    | 'UM'
    | 'US'
    | 'UY'
    | 'UZ'
    | 'VU'
    | 'VE'
    | 'VN'
    | 'VG'
    | 'VI'
    | 'WF'
    | 'EH'
    | 'YE'
    | 'ZM'
    | 'ZW'
  >;

  /**
   * filter by Brand id
   */
  brand_id?: string;

  /**
   * Filter by cancel_at_next_billing_date (subscriptions scheduled for cancellation)
   */
  cancel_at_next_billing_date?: boolean;

  /**
   * Get events after this created time
   */
  created_at_gte?: string;

  /**
   * Get events created before this time
   */
  created_at_lte?: string;

  /**
   * Filter by currency
   */
  currency?:
    | 'AED'
    | 'ALL'
    | 'AMD'
    | 'ANG'
    | 'AOA'
    | 'ARS'
    | 'AUD'
    | 'AWG'
    | 'AZN'
    | 'BAM'
    | 'BBD'
    | 'BDT'
    | 'BGN'
    | 'BHD'
    | 'BIF'
    | 'BMD'
    | 'BND'
    | 'BOB'
    | 'BRL'
    | 'BSD'
    | 'BWP'
    | 'BYN'
    | 'BZD'
    | 'CAD'
    | 'CHF'
    | 'CLP'
    | 'CNY'
    | 'COP'
    | 'CRC'
    | 'CUP'
    | 'CVE'
    | 'CZK'
    | 'DJF'
    | 'DKK'
    | 'DOP'
    | 'DZD'
    | 'EGP'
    | 'ETB'
    | 'EUR'
    | 'FJD'
    | 'FKP'
    | 'GBP'
    | 'GEL'
    | 'GHS'
    | 'GIP'
    | 'GMD'
    | 'GNF'
    | 'GTQ'
    | 'GYD'
    | 'HKD'
    | 'HNL'
    | 'HRK'
    | 'HTG'
    | 'HUF'
    | 'IDR'
    | 'ILS'
    | 'INR'
    | 'IQD'
    | 'JMD'
    | 'JOD'
    | 'JPY'
    | 'KES'
    | 'KGS'
    | 'KHR'
    | 'KMF'
    | 'KRW'
    | 'KWD'
    | 'KYD'
    | 'KZT'
    | 'LAK'
    | 'LBP'
    | 'LKR'
    | 'LRD'
    | 'LSL'
    | 'LYD'
    | 'MAD'
    | 'MDL'
    | 'MGA'
    | 'MKD'
    | 'MMK'
    | 'MNT'
    | 'MOP'
    | 'MRU'
    | 'MUR'
    | 'MVR'
    | 'MWK'
    | 'MXN'
    | 'MYR'
    | 'MZN'
    | 'NAD'
    | 'NGN'
    | 'NIO'
    | 'NOK'
    | 'NPR'
    | 'NZD'
    | 'OMR'
    | 'PAB'
    | 'PEN'
    | 'PGK'
    | 'PHP'
    | 'PKR'
    | 'PLN'
    | 'PYG'
    | 'QAR'
    | 'RON'
    | 'RSD'
    | 'RUB'
    | 'RWF'
    | 'SAR'
    | 'SBD'
    | 'SCR'
    | 'SEK'
    | 'SGD'
    | 'SHP'
    | 'SLE'
    | 'SLL'
    | 'SOS'
    | 'SRD'
    | 'SSP'
    | 'STN'
    | 'SVC'
    | 'SZL'
    | 'THB'
    | 'TND'
    | 'TOP'
    | 'TRY'
    | 'TTD'
    | 'TWD'
    | 'TZS'
    | 'UAH'
    | 'UGX'
    | 'USD'
    | 'UYU'
    | 'UZS'
    | 'VES'
    | 'VND'
    | 'VUV'
    | 'WST'
    | 'XAF'
    | 'XCD'
    | 'XOF'
    | 'XPF'
    | 'YER'
    | 'ZAR'
    | 'ZMW';

  /**
   * Filter by customer id
   */
  customer_id?: string;

  /**
   * Filter by the trial. `true` gives the subscriptions with a trial that runs now:
   * `status` is `active` and `trial_end` is after the current time. `false` gives
   * all other subscriptions. For a business with a very large number of
   * subscriptions, `false` can use all of the time of a list query. Then add a
   * filter, for example `created_at_gte`.
   */
  in_trial?: boolean;

  /**
   * Shows the translated name, description and unit of the catalog entities in this
   * locale. The value must be a code from `GET /locales`, for example `fr`. A field
   * with no translation, an unknown code, or no code shows the base text.
   *
   * Do not send a text from a localized response back in a create or update request.
   * The base text then changes to the translated text.
   */
  locale?: string;

  /**
   * Get the subscriptions with a next billing date at or after this time
   */
  next_billing_date_gte?: string;

  /**
   * Get the subscriptions with a next billing date at or before this time
   */
  next_billing_date_lte?: string;

  /**
   * Filter by the payment interval, for example `Month` or `Year`. Each subscription
   * in the list has one of these intervals.
   */
  payment_frequency_interval?: Array<'Day' | 'Week' | 'Month' | 'Year'>;

  /**
   * Filter by product id
   */
  product_id?: string;

  /**
   * Find the subscriptions that contain this text in the subscription id, the
   * metadata, or the id, name or email of the customer. The text has 3 to 100
   * characters.
   */
  q?: string;

  /**
   * Get the subscriptions with a `recurring_pre_tax_amount` that is equal to or more
   * than this value, in the smallest unit of the subscription currency.
   */
  recurring_pre_tax_amount_gte?: number;

  /**
   * Get the subscriptions with a `recurring_pre_tax_amount` that is equal to or less
   * than this value, in the smallest unit of the subscription currency.
   */
  recurring_pre_tax_amount_lte?: number;

  /**
   * The field that sets the order of the list. The default is `created_at`. `amount`
   * compares `recurring_pre_tax_amount`, and it needs a `currency` filter.
   * Subscriptions with the same value are in `created_at` order, then in
   * `subscription_id` order. These orders also follow `sort_order`.
   */
  sort_by?: 'created_at' | 'next_billing_date' | 'amount';

  /**
   * The direction of the sort. The default is `desc`.
   */
  sort_order?: 'asc' | 'desc';

  /**
   * Filter by status
   */
  status?: 'pending' | 'active' | 'on_hold' | 'paused' | 'cancelled' | 'failed' | 'expired' | 'past_due';

  /**
   * Filter by more than one status. Each subscription in the list has one of these
   * statuses. With `status`, each subscription must also have that status.
   */
  statuses?: Array<SubscriptionStatus>;
}

export interface SubscriptionCreateParams {
  /**
   * Billing address information for the subscription
   */
  billing: PaymentsAPI.BillingAddress;

  /**
   * Customer details for the subscription
   */
  customer: PaymentsAPI.CustomerRequest;

  /**
   * Unique identifier of the product to subscribe to
   */
  product_id: string;

  /**
   * Number of units to subscribe for. Must be at least 1.
   */
  quantity: number;

  /**
   * Attach addons to this subscription
   */
  addons?: Array<AttachAddon> | null;

  /**
   * List of payment methods allowed during checkout.
   *
   * Customers will **never** see payment methods that are **not** in this list.
   * However, adding a method here **does not guarantee** customers will see it.
   * Availability still depends on other factors (e.g., customer location, merchant
   * settings).
   */
  allowed_payment_method_types?: Array<PaymentsAPI.PaymentMethodTypes> | null;

  /**
   * Fix the currency in which the end customer is billed. If Dodo Payments cannot
   * support that currency for this transaction, it will not proceed
   */
  billing_currency?: MiscAPI.Currency | null;

  /**
   * Optional business / legal name associated with the tax id. When provided
   * together with a valid tax id for a B2B purchase, this name is rendered on the
   * invoice instead of the customer's personal name.
   */
  customer_business_name?: string | null;

  /**
   * @deprecated Use `discount_id` instead.
   */
  discount_code?: string | null;

  /**
   * Stacked discount codes to apply, in order of application. Max 20. Cannot be used
   * together with discount_code.
   */
  discount_codes?: Array<string> | null;

  /**
   * Override merchant default 3DS behaviour for this subscription
   */
  force_3ds?: boolean | null;

  /**
   * Override the merchant-level mandate floor (in INR paise) for INR e-mandates on
   * Indian-card recurring payments. The mandate amount sent to the processor is
   * `max(this_floor, actual_billing_amount)`, so this is effectively the
   * customer-facing authorization ceiling whenever billing is lower. When unset, the
   * merchant setting applies; when that's also unset, the system default of ₹15,000
   * applies.
   */
  mandate_min_amount_inr_paise?: number | null;

  /**
   * Additional metadata for the subscription Defaults to empty if not specified
   */
  metadata?: MiscAPI.Metadata;

  on_demand?: OnDemandSubscription | null;

  /**
   * List of one time products that will be bundled with the first payment for this
   * subscription
   */
  one_time_product_cart?: Array<PaymentsAPI.OneTimeProductCartItem> | null;

  /**
   * If true, generates a payment link. Defaults to false if not specified.
   */
  payment_link?: boolean | null;

  /**
   * Optional payment method ID to use for this subscription. If provided,
   * customer_id must also be provided (via AttachExistingCustomer). The payment
   * method will be validated for eligibility with the subscription's currency.
   */
  payment_method_id?: string | null;

  /**
   * If true, redirects the customer immediately after payment completion False by
   * default
   */
  redirect_immediately?: boolean;

  /**
   * If true, the customer's phone number is required to create this subscription.
   * Typically set alongside `payment_link=true` so merchants can enforce phone
   * collection on the hosted payment page. Defaults to false.
   */
  require_phone_number?: boolean;

  /**
   * Optional URL to redirect after successful subscription creation
   */
  return_url?: string | null;

  /**
   * If true, returns a shortened payment link. Defaults to false if not specified.
   */
  short_link?: boolean | null;

  /**
   * Display saved payment methods of a returning customer False by default
   */
  show_saved_payment_methods?: boolean;

  /**
   * Tax ID in case the payment is B2B. If tax id validation fails the payment
   * creation will fail
   */
  tax_id?: string | null;

  /**
   * Optional trial period in days If specified, this value overrides the trial
   * period set in the product's price Must be between 0 and 10000 days
   */
  trial_period_days?: number | null;
}

export interface SubscriptionRetrieveParams {
  /**
   * Shows the translated name, description and unit of the catalog entities in this
   * locale. The value must be a code from `GET /locales`, for example `fr`. A field
   * with no translation, an unknown code, or no code shows the base text.
   *
   * Do not send a text from a localized response back in a create or update request.
   * The base text then changes to the translated text.
   */
  locale?: string;
}

export interface SubscriptionUpdateParams {
  billing?: PaymentsAPI.BillingAddress | null;

  /**
   * When set, the subscription will remain active until the end of billing period
   *
   * An on-demand subscription has no next billing date. For it, `true` fails with
   * 400, unless the same request sends `disable_on_demand`. `false` removes a
   * scheduled cancel. To cancel an on-demand subscription now, send
   * `status: cancelled`.
   */
  cancel_at_next_billing_date?: boolean | null;

  cancel_reason?:
    | 'cancelled_by_customer'
    | 'cancelled_by_merchant'
    | 'cancelled_by_merchant_send_dunning'
    | 'cancelled_by_merchant_grace_period_expired'
    | 'dodo_team'
    | null;

  /**
   * Free-text cancellation comment (only valid when cancelling or scheduling
   * cancellation).
   */
  cancellation_comment?: string | null;

  /**
   * Customer-supplied churn reason (only valid when cancelling or scheduling
   * cancellation).
   */
  cancellation_feedback?: CancellationFeedback | null;

  /**
   * Update credit entitlement cart settings
   */
  credit_entitlement_cart?: Array<SubscriptionUpdateParams.CreditEntitlementCart> | null;

  /**
   * Optional business / legal name associated with the tax id. When provided
   * together with a valid tax id for a B2B subscription, this name is rendered on
   * the invoice instead of the customer's personal name. Send `null` to explicitly
   * clear the business name.
   */
  customer_business_name?: string | null;

  customer_name?: string | null;

  disable_on_demand?: SubscriptionUpdateParams.DisableOnDemand | null;

  /**
   * Arbitrary key-value metadata. Values can be string, integer, number, or boolean.
   */
  metadata?: MiscAPI.Metadata | null;

  next_billing_date?: string | null;

  /**
   * Removed. Use `status: paused` to pause and `status: active` to resume. This
   * field always fails with 422, so a caller still on it gets a loud error instead
   * of a silent no-op.
   */
  pause?: boolean | null;

  /**
   * `true` pauses the subscription at `next_billing_date`, the end of the paid
   * period. `false` removes the scheduled pause and its resume date. Send it alone,
   * or with `resumes_at`.
   */
  pause_at_next_billing_date?: boolean | null;

  /**
   * The date of the automatic resume. On the resume date, the subscription becomes
   * `active` again and starts a new period. `null` removes the date. No field keeps
   * the current value.
   *
   * Send it with `pause_at_next_billing_date: true`, with `status: paused`, or alone
   * for a subscription that is paused or has a scheduled pause.
   */
  resumes_at?: string | null;

  /**
   * Set to `cancelled` to cancel the subscription. See `cancel_reason`,
   * `cancellation_feedback`, `cancellation_comment`, and
   * `cancel_at_next_billing_date` for cancellation options.
   *
   * Set to `paused` to pause an active subscription. Set to `active` to resume a
   * `paused` subscription. `active` also resumes an `on_hold` subscription that has
   * an unpaid pause invoice. This voids that invoice.
   *
   * Send `paused` or `active` alone. A request that combines either with any other
   * field fails with 422. `cancelled` is not exclusive this way — see
   * `cancel_reason` and friends below.
   */
  status?: SubscriptionStatus | null;

  /**
   * New number of `subscription_period_interval` units the subscription entitlement
   * should span. Used together with `subscription_period_interval` to extend the
   * subscription period. The resulting period must not be shorter than the current
   * one (this endpoint only extends).
   */
  subscription_period_count?: number | null;

  /**
   * New interval unit for the subscription period. When changing the period, this
   * may be supplied alongside `subscription_period_count`; if omitted the existing
   * interval is retained.
   */
  subscription_period_interval?: TimeInterval | null;

  tax_id?: string | null;

  /**
   * When the unbilled usage reaches this amount, Dodo Payments charges the unbilled
   * usage at once. Represented in the lowest denomination of the subscription
   * currency. `null` removes the usage threshold. No field keeps the current value.
   */
  usage_threshold_amount?: number | null;

  /**
   * The subscription status after a failed threshold payment. The subscription must
   * have a usage threshold. No field keeps the current value.
   */
  usage_threshold_failure_action?: UsageThresholdFailureAction | null;
}

export namespace SubscriptionUpdateParams {
  export interface CreditEntitlementCart {
    credit_entitlement_id: string;

    /**
     * Auto top-up settings of this credit entitlement on the subscription. The object
     * replaces all 4 settings.
     */
    auto_top_up?: CreditEntitlementsAPI.AutoTopUpRequest | null;

    credits_amount?: string | null;

    /**
     * The number of days until the credits of each new grant expire. On a row with
     * `expires_at_renewal`, the credits also expire at the next renewal or plan
     * change. The earlier time applies.
     */
    expires_after_days?: number | null;

    low_balance_threshold_percent?: number | null;

    max_rollover_count?: number | null;

    overage_enabled?: boolean | null;

    overage_limit?: string | null;

    rollover_enabled?: boolean | null;

    rollover_percentage?: number | null;

    rollover_timeframe_count?: number | null;

    /**
     * Unit of a duration count (e.g. license-key validity period).
     */
    rollover_timeframe_interval?: SubscriptionsAPI.TimeInterval | null;
  }

  export interface DisableOnDemand {
    next_billing_date: string;
  }
}

export interface SubscriptionChargeParams {
  /**
   * The product price. Represented in the lowest denomination of the currency (e.g.,
   * cents for USD). For example, to charge $1.00, pass `100`.
   */
  product_price: number;

  /**
   * Whether adaptive currency fees should be included in the product_price (true) or
   * added on top (false). This field is ignored if adaptive pricing is not enabled
   * for the business.
   */
  adaptive_currency_fees_inclusive?: boolean | null;

  /**
   * Specify how customer balance is used for the payment
   */
  customer_balance_config?: SubscriptionChargeParams.CustomerBalanceConfig | null;

  /**
   * Metadata for the payment. If not passed, the metadata of the subscription will
   * be taken
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * Optional currency of the product price. If not specified, defaults to the
   * currency of the product.
   */
  product_currency?: MiscAPI.Currency | null;

  /**
   * Optional product description override for billing and line items. If not
   * specified, the stored description of the product will be used.
   */
  product_description?: string | null;
}

export namespace SubscriptionChargeParams {
  /**
   * Specify how customer balance is used for the payment
   */
  export interface CustomerBalanceConfig {
    /**
     * Allows Customer Credit to be purchased to settle payments
     */
    allow_customer_credits_purchase?: boolean | null;

    /**
     * Allows Customer Credit Balance to be used to settle payments
     */
    allow_customer_credits_usage?: boolean | null;
  }
}

export interface SubscriptionChangePlanParams {
  /**
   * Unique identifier of the product to subscribe to
   */
  product_id: string;

  /**
   * Proration Billing Mode
   */
  proration_billing_mode:
    | 'prorated_immediately'
    | 'full_immediately'
    | 'difference_immediately'
    | 'do_not_bill'
    | 'prorated_immediately_keep_cycle';

  /**
   * Number of units to subscribe for. Must be at least 1.
   */
  quantity: number;

  /**
   * Whether adaptive currency fees should be included in the price (true) or added
   * on top (false). If not specified, uses the subscription's stored setting.
   */
  adaptive_currency_fees_inclusive?: boolean | null;

  /**
   * Addons for the new plan. Note : Leaving this empty would remove any existing
   * addons
   */
  addons?: Array<AttachAddon> | null;

  /**
   * Cancel the payment link of a pending plan change, so that this change can
   * replace it.
   *
   * The link is cancelled only if the customer has not started to pay. A paid or
   * in-progress payment gives a `409`. A failed cancel gives a `503`, and a retry is
   * safe.
   *
   * The request is validated before the cancel. A later failure, for example an
   * amount below the minimum, leaves the subscription on its current plan with no
   * open link. A retry is safe.
   *
   * The preview route shares this request body and ignores this field.
   */
  cancel_older_payment_link?: boolean;

  /**
   * Replace a scheduled plan change with this one.
   *
   * The scheduled change is cancelled by the transaction that applies this change. A
   * change that never applies leaves the schedule in place.
   *
   * `effective_at: next_billing_date` is allowed. The new schedule then replaces the
   * old one in the request transaction.
   *
   * A pending plan change still gets a `409`. This field does not affect it.
   *
   * The preview route shares this request body, so a preview that sets this field
   * also passes the scheduled-change `409`.
   */
  cancel_scheduled_change_plan?: boolean;

  /**
   * Collect the plan-change amount with a payment link. The customer then pays on a
   * checkout page.
   *
   * The business needs the `allow_plan_change_via_payment_link` capability. The
   * request needs `effective_at: immediately`. The request also needs
   * `on_payment_failure: prevent_change`.
   *
   * The preview route shares this request body and ignores this field.
   */
  collect_via_payment_link?: boolean;

  /**
   * Where a downgrade credit goes. Only invoice-led subscriptions read it. The
   * default is `customer_balance`.
   */
  credit?: 'customer_balance' | 'refund' | null;

  /**
   * @deprecated Use `discount_id` instead.
   */
  discount_code?: string | null;

  /**
   * Stacked discount codes to apply to the new plan. Max 20. Cannot be used together
   * with discount_code. If provided, replaces any existing discount codes. Empty
   * array removes all discounts. If not provided (None), existing discounts with
   * preserve_on_plan_change=true are preserved.
   */
  discount_codes?: Array<string> | null;

  /**
   * When to apply the plan change.
   *
   * - `immediately` (default): Apply the plan change right away
   * - `next_billing_date`: Schedule the change for the next billing date
   */
  effective_at?: 'immediately' | 'next_billing_date';

  /**
   * The invoice of a plan change billed now. Only invoice-led subscriptions read it.
   */
  invoice?: SubscriptionChangePlanParams.Invoice | null;

  /**
   * Metadata for the payment. If not passed, the metadata of the subscription will
   * be taken
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * Controls behavior when the plan change payment fails.
   *
   * - `prevent_change`: Keep subscription on current plan until payment succeeds
   * - `apply_change` (default): Apply plan change immediately regardless of payment
   *   outcome
   *
   * With `effective_at: next_billing_date`, the plan change payment replaces the
   * renewal payment. If that payment fails with `prevent_change`, the plan change is
   * cancelled. The subscription then renews on the current plan, with the usual
   * payment retries.
   *
   * If not specified, uses the business-level default setting.
   */
  on_payment_failure?: 'prevent_change' | 'apply_change' | null;

  /**
   * The URL that receives the customer after they pay the payment link. Needs
   * `collect_via_payment_link: true`. Without it, the request gets a `422`. A change
   * that collects no money issues no link and does not use the URL. The preview
   * route validates this field but does not use it.
   *
   * The redirect adds `subscription_id`, `payment_id` and `status`. The `status`
   * value is the status of the plan-change payment. It is not the status of the
   * subscription. When that payment fails, the subscription stays active on its
   * current plan. To try again, call this endpoint again to get a new link. The new
   * plan can apply after the redirect, when the payment webhook arrives.
   */
  return_url?: string | null;
}

export namespace SubscriptionChangePlanParams {
  /**
   * The invoice of a plan change billed now. Only invoice-led subscriptions read it.
   */
  export interface Invoice {
    /**
     * The collection method of the invoice. The subscription value applies when
     * absent.
     */
    collection_method?: InvoicesAPI.CollectionMethod | null;

    /**
     * `false` keeps the invoice as a draft for review. Default `true`.
     */
    finalize?: boolean;

    /**
     * The terms of the plan-change invoice. The subscription terms apply when absent.
     */
    payment_terms?: Invoice.DueOnReceipt | Invoice.Net | null;
  }

  export namespace Invoice {
    export interface DueOnReceipt {
      type: 'due_on_receipt';
    }

    export interface Net {
      days: number;

      type: 'net';
    }
  }
}

export interface SubscriptionRetrieveUsageHistoryParams extends DefaultPageNumberPaginationParams {
  /**
   * Filter by end date (inclusive)
   */
  end_date?: string | null;

  /**
   * Filter by specific meter ID
   */
  meter_id?: string | null;

  /**
   * Filter by start date (inclusive)
   */
  start_date?: string | null;
}

export interface SubscriptionUpdatePaymentMethodParams {
  payment_method: SubscriptionUpdatePaymentMethodParams.New | SubscriptionUpdatePaymentMethodParams.Existing;
}

export namespace SubscriptionUpdatePaymentMethodParams {
  export interface New {
    type: 'new';

    /**
     * List of payment methods allowed during checkout.
     *
     * Customers will **never** see payment methods that are **not** in this list.
     * However, adding a method here **does not guarantee** customers will see it.
     * Availability still depends on other factors (e.g., customer location, merchant
     * settings).
     */
    allowed_payment_method_types?: Array<PaymentsAPI.PaymentMethodTypes> | null;

    return_url?: string | null;
  }

  export interface Existing {
    payment_method_id: string;

    type: 'existing';
  }
}

export interface SubscriptionPreviewChangePlanParams {
  /**
   * Unique identifier of the product to subscribe to
   */
  product_id: string;

  /**
   * Proration Billing Mode
   */
  proration_billing_mode:
    | 'prorated_immediately'
    | 'full_immediately'
    | 'difference_immediately'
    | 'do_not_bill'
    | 'prorated_immediately_keep_cycle';

  /**
   * Number of units to subscribe for. Must be at least 1.
   */
  quantity: number;

  /**
   * Whether adaptive currency fees should be included in the price (true) or added
   * on top (false). If not specified, uses the subscription's stored setting.
   */
  adaptive_currency_fees_inclusive?: boolean | null;

  /**
   * Addons for the new plan. Note : Leaving this empty would remove any existing
   * addons
   */
  addons?: Array<AttachAddon> | null;

  /**
   * Cancel the payment link of a pending plan change, so that this change can
   * replace it.
   *
   * The link is cancelled only if the customer has not started to pay. A paid or
   * in-progress payment gives a `409`. A failed cancel gives a `503`, and a retry is
   * safe.
   *
   * The request is validated before the cancel. A later failure, for example an
   * amount below the minimum, leaves the subscription on its current plan with no
   * open link. A retry is safe.
   *
   * The preview route shares this request body and ignores this field.
   */
  cancel_older_payment_link?: boolean;

  /**
   * Replace a scheduled plan change with this one.
   *
   * The scheduled change is cancelled by the transaction that applies this change. A
   * change that never applies leaves the schedule in place.
   *
   * `effective_at: next_billing_date` is allowed. The new schedule then replaces the
   * old one in the request transaction.
   *
   * A pending plan change still gets a `409`. This field does not affect it.
   *
   * The preview route shares this request body, so a preview that sets this field
   * also passes the scheduled-change `409`.
   */
  cancel_scheduled_change_plan?: boolean;

  /**
   * Collect the plan-change amount with a payment link. The customer then pays on a
   * checkout page.
   *
   * The business needs the `allow_plan_change_via_payment_link` capability. The
   * request needs `effective_at: immediately`. The request also needs
   * `on_payment_failure: prevent_change`.
   *
   * The preview route shares this request body and ignores this field.
   */
  collect_via_payment_link?: boolean;

  /**
   * Where a downgrade credit goes. Only invoice-led subscriptions read it. The
   * default is `customer_balance`.
   */
  credit?: 'customer_balance' | 'refund' | null;

  /**
   * @deprecated Use `discount_id` instead.
   */
  discount_code?: string | null;

  /**
   * Stacked discount codes to apply to the new plan. Max 20. Cannot be used together
   * with discount_code. If provided, replaces any existing discount codes. Empty
   * array removes all discounts. If not provided (None), existing discounts with
   * preserve_on_plan_change=true are preserved.
   */
  discount_codes?: Array<string> | null;

  /**
   * When to apply the plan change.
   *
   * - `immediately` (default): Apply the plan change right away
   * - `next_billing_date`: Schedule the change for the next billing date
   */
  effective_at?: 'immediately' | 'next_billing_date';

  /**
   * The invoice of a plan change billed now. Only invoice-led subscriptions read it.
   */
  invoice?: SubscriptionPreviewChangePlanParams.Invoice | null;

  /**
   * Metadata for the payment. If not passed, the metadata of the subscription will
   * be taken
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * Controls behavior when the plan change payment fails.
   *
   * - `prevent_change`: Keep subscription on current plan until payment succeeds
   * - `apply_change` (default): Apply plan change immediately regardless of payment
   *   outcome
   *
   * With `effective_at: next_billing_date`, the plan change payment replaces the
   * renewal payment. If that payment fails with `prevent_change`, the plan change is
   * cancelled. The subscription then renews on the current plan, with the usual
   * payment retries.
   *
   * If not specified, uses the business-level default setting.
   */
  on_payment_failure?: 'prevent_change' | 'apply_change' | null;

  /**
   * The URL that receives the customer after they pay the payment link. Needs
   * `collect_via_payment_link: true`. Without it, the request gets a `422`. A change
   * that collects no money issues no link and does not use the URL. The preview
   * route validates this field but does not use it.
   *
   * The redirect adds `subscription_id`, `payment_id` and `status`. The `status`
   * value is the status of the plan-change payment. It is not the status of the
   * subscription. When that payment fails, the subscription stays active on its
   * current plan. To try again, call this endpoint again to get a new link. The new
   * plan can apply after the redirect, when the payment webhook arrives.
   */
  return_url?: string | null;
}

export namespace SubscriptionPreviewChangePlanParams {
  /**
   * The invoice of a plan change billed now. Only invoice-led subscriptions read it.
   */
  export interface Invoice {
    /**
     * The collection method of the invoice. The subscription value applies when
     * absent.
     */
    collection_method?: InvoicesAPI.CollectionMethod | null;

    /**
     * `false` keeps the invoice as a draft for review. Default `true`.
     */
    finalize?: boolean;

    /**
     * The terms of the plan-change invoice. The subscription terms apply when absent.
     */
    payment_terms?: Invoice.DueOnReceipt | Invoice.Net | null;
  }

  export namespace Invoice {
    export interface DueOnReceipt {
      type: 'due_on_receipt';
    }

    export interface Net {
      days: number;

      type: 'net';
    }
  }
}

export interface SubscriptionStartTrialParams {
  /**
   * Body param
   */
  collection_method: InvoicesAPI.CollectionMethod;

  /**
   * Body param
   */
  currency: MiscAPI.Currency;

  /**
   * Body param
   */
  customer_id: string;

  /**
   * Body param: A recurring product.
   */
  product_id: string;

  /**
   * Body param: The billing address of an invoice request.
   */
  billing_address?: SubscriptionStartTrialParams.BillingAddress | null;

  /**
   * Body param: A saved card of the customer. Automatic charge needs it.
   */
  payment_method_id?: string | null;

  /**
   * Body param: The terms of the trial fee invoice and of the invoices after the
   * trial.
   */
  payment_terms?: SubscriptionStartTrialParams.DueOnReceipt | SubscriptionStartTrialParams.Net | null;

  /**
   * Body param
   */
  quantity?: number;

  /**
   * Body param: `true` keeps each renewal draft for review before it finalises.
   */
  review_required?: boolean;

  /**
   * Body param
   */
  tax_id?: string | null;

  /**
   * Body param: 1 to 730 days. When this is not set, the product trial applies and
   * the trial misuse check runs.
   */
  trial_period_days?: number | null;

  /**
   * Header param: A key of 1 to 255 characters. A repeat with the same key returns
   * the first trial.
   */
  'Idempotency-Key'?: string;
}

export namespace SubscriptionStartTrialParams {
  /**
   * The billing address of an invoice request.
   */
  export interface BillingAddress {
    /**
     * Two-letter ISO country code (ISO 3166-1 alpha-2)
     */
    country: MiscAPI.CountryCode;

    city?: string | null;

    state?: string | null;

    street?: string | null;

    zipcode?: string | null;
  }

  export interface DueOnReceipt {
    type: 'due_on_receipt';
  }

  export interface Net {
    days: number;

    type: 'net';
  }
}

export declare namespace Subscriptions {
  export {
    type AddonCartResponseItem as AddonCartResponseItem,
    type AttachAddon as AttachAddon,
    type CancellationFeedback as CancellationFeedback,
    type CreditEntitlementCartResponse as CreditEntitlementCartResponse,
    type FuturePayment as FuturePayment,
    type MeterCartResponseItem as MeterCartResponseItem,
    type MeterCreditEntitlementCartResponse as MeterCreditEntitlementCartResponse,
    type OnDemandSubscription as OnDemandSubscription,
    type ScheduledPlanChange as ScheduledPlanChange,
    type Subscription as Subscription,
    type SubscriptionCancelledBy as SubscriptionCancelledBy,
    type SubscriptionStatus as SubscriptionStatus,
    type TimeInterval as TimeInterval,
    type TrialType as TrialType,
    type UpdateSubscriptionPlanReq as UpdateSubscriptionPlanReq,
    type UsageThresholdFailureAction as UsageThresholdFailureAction,
    type SubscriptionCreateResponse as SubscriptionCreateResponse,
    type SubscriptionListResponse as SubscriptionListResponse,
    type SubscriptionChangePlanResponse as SubscriptionChangePlanResponse,
    type SubscriptionChargeResponse as SubscriptionChargeResponse,
    type SubscriptionPreviewChangePlanResponse as SubscriptionPreviewChangePlanResponse,
    type SubscriptionRetrieveCreditUsageResponse as SubscriptionRetrieveCreditUsageResponse,
    type SubscriptionRetrieveUsageHistoryResponse as SubscriptionRetrieveUsageHistoryResponse,
    type SubscriptionStartTrialResponse as SubscriptionStartTrialResponse,
    type SubscriptionUpdatePaymentMethodResponse as SubscriptionUpdatePaymentMethodResponse,
    type SubscriptionListResponsesDefaultPageNumberPagination as SubscriptionListResponsesDefaultPageNumberPagination,
    type SubscriptionRetrieveUsageHistoryResponsesDefaultPageNumberPagination as SubscriptionRetrieveUsageHistoryResponsesDefaultPageNumberPagination,
    type SubscriptionListParams as SubscriptionListParams,
    type SubscriptionCreateParams as SubscriptionCreateParams,
    type SubscriptionRetrieveParams as SubscriptionRetrieveParams,
    type SubscriptionUpdateParams as SubscriptionUpdateParams,
    type SubscriptionChargeParams as SubscriptionChargeParams,
    type SubscriptionChangePlanParams as SubscriptionChangePlanParams,
    type SubscriptionRetrieveUsageHistoryParams as SubscriptionRetrieveUsageHistoryParams,
    type SubscriptionUpdatePaymentMethodParams as SubscriptionUpdatePaymentMethodParams,
    type SubscriptionPreviewChangePlanParams as SubscriptionPreviewChangePlanParams,
    type SubscriptionStartTrialParams as SubscriptionStartTrialParams,
  };
}
