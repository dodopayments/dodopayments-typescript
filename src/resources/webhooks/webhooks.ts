// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Errors from '../../core/error';
import * as LicenseKeysAPI from '../license-keys';
import * as MiscAPI from '../misc';
import * as PaymentsAPI from '../payments';
import * as RefundsAPI from '../refunds';
import * as SubscriptionsAPI from '../subscriptions';
import * as WebhookEventsAPI from '../webhook-events';
import * as BalancesAPI from '../credit-entitlements/balances';
import * as CustomersAPI from '../customers/customers';
import * as DiscountsAPI from '../discounts/discounts';
import * as DisputesAPI from '../disputes/disputes';
import * as GrantsAPI from '../entitlements/grants';
import * as InvoicesAPI from '../invoices/invoices';
import * as ProductsAPI from '../products/products';
import * as HeadersAPI from './headers';
import { HeaderRetrieveResponse, HeaderUpdateParams, Headers } from './headers';
import { Webhook, WebhookVerificationError } from 'standardwebhooks';
import { APIPromise } from '../../core/api-promise';
import { CursorPagePagination, type CursorPagePaginationParams, PagePromise } from '../../core/pagination';
import { HeadersLike, buildHeaders, webhookHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Webhooks extends APIResource {
  headers: HeadersAPI.Headers = new HeadersAPI.Headers(this._client);

  /**
   * List all webhooks
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const webhookDetails of client.webhooks.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: WebhookListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<WebhookDetailsCursorPagePagination, WebhookDetails> {
    return this._client.getAPIList('/webhooks', CursorPagePagination<WebhookDetails>, { query, ...options });
  }

  /**
   * Create a new webhook
   *
   * @example
   * ```ts
   * const webhookDetails = await client.webhooks.create({
   *   url: 'url',
   * });
   * ```
   */
  create(body: WebhookCreateParams, options?: RequestOptions): APIPromise<WebhookDetails> {
    return this._client.post('/webhooks', { body, ...options });
  }

  /**
   * Get a webhook by id
   *
   * @example
   * ```ts
   * const webhookDetails = await client.webhooks.retrieve(
   *   'whk_YdWqVEGKmSYKbsIyDxEab',
   * );
   * ```
   */
  retrieve(webhookID: string, options?: RequestOptions): APIPromise<WebhookDetails> {
    return this._client.get(path`/webhooks/${webhookID}`, options);
  }

  /**
   * Delete a webhook by id
   *
   * @example
   * ```ts
   * await client.webhooks.delete('whk_YdWqVEGKmSYKbsIyDxEab');
   * ```
   */
  delete(webhookID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/webhooks/${webhookID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Patch a webhook by id
   *
   * @example
   * ```ts
   * const webhookDetails = await client.webhooks.update(
   *   'whk_YdWqVEGKmSYKbsIyDxEab',
   * );
   * ```
   */
  update(webhookID: string, body: WebhookUpdateParams, options?: RequestOptions): APIPromise<WebhookDetails> {
    return this._client.patch(path`/webhooks/${webhookID}`, { body, ...options });
  }

  /**
   * Get webhook secret by id
   *
   * @example
   * ```ts
   * const response = await client.webhooks.retrieveSecret(
   *   'whk_YdWqVEGKmSYKbsIyDxEab',
   * );
   * ```
   */
  retrieveSecret(webhookID: string, options?: RequestOptions): APIPromise<WebhookRetrieveSecretResponse> {
    return this._client.get(path`/webhooks/${webhookID}/secret`, options);
  }

  unwrap(
    body: string,
    { headers, key }: { headers: NonNullable<HeadersLike>; key?: string },
  ): UnwrapWebhookEvent {
    if (!headers) {
      throw new Errors.WebhookVerificationError({
        message: 'Webhook headers are required in order to unwrap',
      });
    }
    const keyStr: string | null = key === undefined ? this._client.webhookKey : key;
    if (!keyStr || keyStr === 'whsec_')
      throw new Error('Webhook key must not be null or empty in order to unwrap');
    const wh = new Webhook(keyStr);
    try {
      wh.verify(body, webhookHeaders(headers));
    } catch (err) {
      if (!(err instanceof WebhookVerificationError)) throw err;
      throw new Errors.WebhookVerificationError({ message: err.message, cause: err });
    }
    return JSON.parse(body) as UnwrapWebhookEvent;
  }

  unsafeUnwrap(body: string): UnsafeUnwrapWebhookEvent {
    return JSON.parse(body) as UnsafeUnwrapWebhookEvent;
  }
}

export type WebhookDetailsCursorPagePagination = CursorPagePagination<WebhookDetails>;

export interface WebhookDetails {
  /**
   * The webhook's ID.
   */
  id: string;

  /**
   * Created at timestamp
   */
  created_at: string;

  /**
   * An example webhook name.
   */
  description: string;

  /**
   * Metadata of the webhook
   */
  metadata: { [key: string]: string };

  /**
   * Updated at timestamp
   */
  updated_at: string;

  /**
   * Url endpoint of the webhook
   */
  url: string;

  /**
   * Status of the webhook.
   *
   * If true, events are not sent
   */
  disabled?: boolean | null;

  /**
   * Filter events to the webhook.
   *
   * Webhook event will only be sent for events in the list.
   */
  filter_types?: Array<string> | null;

  /**
   * Configured rate limit
   */
  rate_limit?: number | null;
}

export interface WebhookRetrieveSecretResponse {
  secret: string;
}

export interface AbandonedCheckoutDetectedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  data: AbandonedCheckoutDetectedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'abandoned_checkout.detected';
}

export namespace AbandonedCheckoutDetectedWebhookEvent {
  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  export interface Data {
    abandoned_at: string;

    abandonment_reason: 'payment_failed' | 'checkout_incomplete';

    /**
     * Brand id this abandoned checkout belongs to
     */
    brand_id: string;

    customer_id: string;

    payment_id: string;

    status: 'abandoned' | 'recovering' | 'recovered' | 'exhausted' | 'opted_out';

    recovered_payment_id?: string | null;
  }
}

export interface AbandonedCheckoutRecoveredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  data: AbandonedCheckoutRecoveredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'abandoned_checkout.recovered';
}

export namespace AbandonedCheckoutRecoveredWebhookEvent {
  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  export interface Data {
    abandoned_at: string;

    abandonment_reason: 'payment_failed' | 'checkout_incomplete';

    /**
     * Brand id this abandoned checkout belongs to
     */
    brand_id: string;

    customer_id: string;

    payment_id: string;

    status: 'abandoned' | 'recovering' | 'recovered' | 'exhausted' | 'opted_out';

    recovered_payment_id?: string | null;
  }
}

export interface CheckoutSessionBlockedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The payload of a `checkout_session.blocked` webhook.
   */
  data: CheckoutSessionBlockedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.blocked';
}

export namespace CheckoutSessionBlockedWebhookEvent {
  /**
   * The payload of a `checkout_session.blocked` webhook.
   */
  export interface Data {
    checkout_session_id: string;

    /**
     * The reason that the checkout cannot start a live payment.
     */
    message: string;

    /**
     * The origin host that the session has when Dodo Payments sends the webhook. When
     * the host of `return_url` is the reason, it is that host, and `message` tells
     * this. Null when the checkout has no host, or has a host of Dodo Payments, a host
     * of a site for links (for example `l.instagram.com`) or a private address. After
     * the refusal, a page load from a different site can set the host, if the session
     * had no host or a host of Dodo Payments.
     */
    domain?: string | null;
  }
}

export interface CheckoutSessionCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  data: CheckoutSessionCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.created';
}

export namespace CheckoutSessionCreatedWebhookEvent {
  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  export interface Data {
    billing_address: Data.BillingAddress;

    checkout_session_id: string;

    created_at: string;

    discount_codes: Array<string>;

    expires_at: string;

    /**
     * The source of a checkout session.
     */
    origin: 'merchant' | 'recovery' | 'dunning';

    product_cart: Array<Data.ProductCart>;

    session_type: 'one_time' | 'subscription';

    /**
     * The state of a checkout session for a webhook.
     */
    status: 'open' | 'paid' | 'expired';

    updated_at: string;

    billing_currency?: MiscAPI.Currency | null;

    /**
     * The email that the buyer entered, else the email that the merchant set.
     */
    customer_email?: string | null;

    customer_id?: string | null;

    /**
     * The name that the buyer entered, else the name that the merchant set.
     */
    customer_name?: string | null;

    metadata?: unknown;

    /**
     * The payment that decides the outcome of the session: a succeeded payment, else
     * the newest attempt.
     */
    payment_id?: string | null;

    payment_status?: PaymentsAPI.IntentStatus | null;
  }

  export namespace Data {
    export interface BillingAddress {
      city?: string | null;

      /**
       * ISO country code alpha2 variant
       */
      country?: MiscAPI.CountryCode | null;

      state?: string | null;

      street?: string | null;

      zipcode?: string | null;
    }

    /**
     * One product line of a checkout session.
     */
    export interface ProductCart {
      product_id: string;

      quantity: number;

      /**
       * The amount that the merchant set for a pay-what-you-want product.
       */
      amount?: number | null;
    }
  }
}

export interface CheckoutSessionExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  data: CheckoutSessionExpiredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.expired';
}

export namespace CheckoutSessionExpiredWebhookEvent {
  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  export interface Data {
    billing_address: Data.BillingAddress;

    checkout_session_id: string;

    created_at: string;

    discount_codes: Array<string>;

    expires_at: string;

    /**
     * The source of a checkout session.
     */
    origin: 'merchant' | 'recovery' | 'dunning';

    product_cart: Array<Data.ProductCart>;

    session_type: 'one_time' | 'subscription';

    /**
     * The state of a checkout session for a webhook.
     */
    status: 'open' | 'paid' | 'expired';

    updated_at: string;

    billing_currency?: MiscAPI.Currency | null;

    /**
     * The email that the buyer entered, else the email that the merchant set.
     */
    customer_email?: string | null;

    customer_id?: string | null;

    /**
     * The name that the buyer entered, else the name that the merchant set.
     */
    customer_name?: string | null;

    metadata?: unknown;

    /**
     * The payment that decides the outcome of the session: a succeeded payment, else
     * the newest attempt.
     */
    payment_id?: string | null;

    payment_status?: PaymentsAPI.IntentStatus | null;
  }

  export namespace Data {
    export interface BillingAddress {
      city?: string | null;

      /**
       * ISO country code alpha2 variant
       */
      country?: MiscAPI.CountryCode | null;

      state?: string | null;

      street?: string | null;

      zipcode?: string | null;
    }

    /**
     * One product line of a checkout session.
     */
    export interface ProductCart {
      product_id: string;

      quantity: number;

      /**
       * The amount that the merchant set for a pay-what-you-want product.
       */
      amount?: number | null;
    }
  }
}

export interface CheckoutSessionUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  data: CheckoutSessionUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.updated';
}

export namespace CheckoutSessionUpdatedWebhookEvent {
  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  export interface Data {
    billing_address: Data.BillingAddress;

    checkout_session_id: string;

    created_at: string;

    discount_codes: Array<string>;

    expires_at: string;

    /**
     * The source of a checkout session.
     */
    origin: 'merchant' | 'recovery' | 'dunning';

    product_cart: Array<Data.ProductCart>;

    session_type: 'one_time' | 'subscription';

    /**
     * The state of a checkout session for a webhook.
     */
    status: 'open' | 'paid' | 'expired';

    updated_at: string;

    billing_currency?: MiscAPI.Currency | null;

    /**
     * The email that the buyer entered, else the email that the merchant set.
     */
    customer_email?: string | null;

    customer_id?: string | null;

    /**
     * The name that the buyer entered, else the name that the merchant set.
     */
    customer_name?: string | null;

    metadata?: unknown;

    /**
     * The payment that decides the outcome of the session: a succeeded payment, else
     * the newest attempt.
     */
    payment_id?: string | null;

    payment_status?: PaymentsAPI.IntentStatus | null;
  }

  export namespace Data {
    export interface BillingAddress {
      city?: string | null;

      /**
       * ISO country code alpha2 variant
       */
      country?: MiscAPI.CountryCode | null;

      state?: string | null;

      street?: string | null;

      zipcode?: string | null;
    }

    /**
     * One product line of a checkout session.
     */
    export interface ProductCart {
      product_id: string;

      quantity: number;

      /**
       * The amount that the merchant set for a pay-what-you-want product.
       */
      amount?: number | null;
    }
  }
}

export interface CreditAddedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.added';
}

export interface CreditAutoTopUpFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  data: CreditAutoTopUpFailedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.auto_top_up.failed';
}

export namespace CreditAutoTopUpFailedWebhookEvent {
  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  export interface Data {
    /**
     * Brand id of the subscription
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    subscription_id: string;

    /**
     * The charged amount in minor units of `currency`.
     */
    amount?: number | null;

    /**
     * The credits of the refill. Null when no charge was written.
     */
    credits?: string | null;

    currency?: MiscAPI.Currency | null;

    /**
     * The reason of the processor for a failed charge.
     */
    failure_reason?: string | null;

    invoice_id?: string | null;

    payment_id?: string | null;
  }
}

export interface CreditAutoTopUpSucceededWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  data: CreditAutoTopUpSucceededWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.auto_top_up.succeeded';
}

export namespace CreditAutoTopUpSucceededWebhookEvent {
  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  export interface Data {
    /**
     * Brand id of the subscription
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    subscription_id: string;

    /**
     * The charged amount in minor units of `currency`.
     */
    amount?: number | null;

    /**
     * The credits of the refill. Null when no charge was written.
     */
    credits?: string | null;

    currency?: MiscAPI.Currency | null;

    /**
     * The reason of the processor for a failed charge.
     */
    failure_reason?: string | null;

    invoice_id?: string | null;

    payment_id?: string | null;
  }
}

export interface CreditBalanceLowWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for credit.balance_low event
   */
  data: CreditBalanceLowWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.balance_low';
}

export namespace CreditBalanceLowWebhookEvent {
  /**
   * Webhook payload for credit.balance_low event
   */
  export interface Data {
    available_balance: string;

    /**
     * Brand id this credit entitlement belongs to
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    subscription_credits_amount: string;

    subscription_id: string;

    threshold_amount: string;

    threshold_percent: number;
  }
}

export interface CreditDeductedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.deducted';
}

export interface CreditExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.expired';
}

export interface CreditManualAdjustmentWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.manual_adjustment';
}

export interface CreditOverageChargedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.overage_charged';
}

export interface CreditOverageResetWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.overage_reset';
}

export interface CreditRolledOverWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.rolled_over';
}

export interface CreditRolloverForfeitedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.rollover_forfeited';
}

export interface CustomerCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: CustomersAPI.Customer;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'customer.created';
}

export interface CustomerUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: CustomersAPI.Customer;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'customer.updated';
}

export interface DiscountCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  data: DiscountCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'discount.created';
}

export namespace DiscountCreatedWebhookEvent {
  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  export interface Data extends DiscountsAPI.Discount {
    /**
     * The time when the merchant deleted the discount. Null for a live discount.
     */
    deleted_at?: string | null;
  }
}

export interface DiscountDeletedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  data: DiscountDeletedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'discount.deleted';
}

export namespace DiscountDeletedWebhookEvent {
  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  export interface Data extends DiscountsAPI.Discount {
    /**
     * The time when the merchant deleted the discount. Null for a live discount.
     */
    deleted_at?: string | null;
  }
}

export interface DiscountUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  data: DiscountUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'discount.updated';
}

export namespace DiscountUpdatedWebhookEvent {
  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  export interface Data extends DiscountsAPI.Discount {
    /**
     * The time when the merchant deleted the discount. Null for a live discount.
     */
    deleted_at?: string | null;
  }
}

export interface DisputeAcceptedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.accepted';
}

export interface DisputeCancelledWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.cancelled';
}

export interface DisputeChallengedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.challenged';
}

export interface DisputeExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.expired';
}

export interface DisputeLostWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.lost';
}

export interface DisputeOpenedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.opened';
}

export interface DisputeWonWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.won';
}

export interface DunningRecoveredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  data: DunningRecoveredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dunning.recovered';
}

export namespace DunningRecoveredWebhookEvent {
  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  export interface Data {
    /**
     * Brand id this dunning attempt belongs to
     */
    brand_id: string;

    created_at: string;

    customer_id: string;

    status: 'recovering' | 'recovered' | 'exhausted';

    subscription_id: string;

    trigger_state: 'on_hold' | 'cancelled' | 'past_due';

    payment_id?: string | null;
  }
}

export interface DunningStartedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  data: DunningStartedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dunning.started';
}

export namespace DunningStartedWebhookEvent {
  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  export interface Data {
    /**
     * Brand id this dunning attempt belongs to
     */
    brand_id: string;

    created_at: string;

    customer_id: string;

    status: 'recovering' | 'recovered' | 'exhausted';

    subscription_id: string;

    trigger_state: 'on_hold' | 'cancelled' | 'past_due';

    payment_id?: string | null;
  }
}

export interface EntitlementGrantCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.created';
}

export interface EntitlementGrantDeliveredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.delivered';
}

export interface EntitlementGrantFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.failed';
}

export interface EntitlementGrantRevokedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.revoked';
}

export interface InvoiceFinalizedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.finalized';
}

export interface InvoiceMarkedUncollectableWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.marked_uncollectable';
}

export interface InvoicePaidWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.paid';
}

export interface InvoicePastDueWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.past_due';
}

export interface InvoicePaymentFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.payment_failed';
}

export interface InvoiceReopenedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.reopened';
}

export interface InvoiceSentWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.sent';
}

export interface InvoiceVoidedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.voided';
}

export interface LicenseKeyCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: LicenseKeysAPI.LicenseKey;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'license_key.created';
}

export interface PaymentCancelledWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.cancelled';
}

export interface PaymentFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.failed';
}

export interface PaymentProcessingWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.processing';
}

export interface PaymentSucceededWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.succeeded';
}

export interface PayoutCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.created';
}

export namespace PayoutCreatedWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutFailedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.failed';
}

export namespace PayoutFailedWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutInProgressWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutInProgressWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.in_progress';
}

export namespace PayoutInProgressWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutOnHoldWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutOnHoldWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.on_hold';
}

export namespace PayoutOnHoldWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutSuccessWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutSuccessWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.success';
}

export namespace PayoutSuccessWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface ProductCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  data: ProductCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'product.created';
}

export namespace ProductCreatedWebhookEvent {
  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  export interface Data extends ProductsAPI.Product {
    /**
     * `true` when the merchant archived the product.
     */
    is_archived: boolean;
  }
}

export interface ProductUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  data: ProductUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'product.updated';
}

export namespace ProductUpdatedWebhookEvent {
  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  export interface Data extends ProductsAPI.Product {
    /**
     * `true` when the merchant archived the product.
     */
    is_archived: boolean;
  }
}

export interface RefundFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: RefundsAPI.Refund;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'refund.failed';
}

export interface RefundSucceededWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: RefundsAPI.Refund;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'refund.succeeded';
}

export interface SubscriptionActiveWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionActiveWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.active';
}

export namespace SubscriptionActiveWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionCancelledWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionCancelledWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.cancelled';
}

export namespace SubscriptionCancelledWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionExpiredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.expired';
}

export namespace SubscriptionExpiredWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionFailedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.failed';
}

export namespace SubscriptionFailedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionOnHoldWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionOnHoldWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.on_hold';
}

export namespace SubscriptionOnHoldWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPastDueWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPastDueWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.past_due';
}

export namespace SubscriptionPastDueWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPausedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPausedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.paused';
}

export namespace SubscriptionPausedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPaymentMethodInactiveWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPaymentMethodInactiveWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.payment_method_inactive';
}

export namespace SubscriptionPaymentMethodInactiveWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPlanChangedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPlanChangedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.plan_changed';
}

export namespace SubscriptionPlanChangedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionReactivatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionReactivatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.reactivated';
}

export namespace SubscriptionReactivatedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionRenewedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionRenewedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.renewed';
}

export namespace SubscriptionRenewedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUnpausedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUnpausedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.unpaused';
}

export namespace SubscriptionUnpausedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUpcomingResumeWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUpcomingResumeWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.upcoming_resume';
}

export namespace SubscriptionUpcomingResumeWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUpdatePaymentMethodWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUpdatePaymentMethodWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.update_payment_method';
}

export namespace SubscriptionUpdatePaymentMethodWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.updated';
}

export namespace SubscriptionUpdatedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface AbandonedCheckoutDetectedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  data: AbandonedCheckoutDetectedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'abandoned_checkout.detected';
}

export namespace AbandonedCheckoutDetectedWebhookEvent {
  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  export interface Data {
    abandoned_at: string;

    abandonment_reason: 'payment_failed' | 'checkout_incomplete';

    /**
     * Brand id this abandoned checkout belongs to
     */
    brand_id: string;

    customer_id: string;

    payment_id: string;

    status: 'abandoned' | 'recovering' | 'recovered' | 'exhausted' | 'opted_out';

    recovered_payment_id?: string | null;
  }
}

export interface AbandonedCheckoutRecoveredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  data: AbandonedCheckoutRecoveredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'abandoned_checkout.recovered';
}

export namespace AbandonedCheckoutRecoveredWebhookEvent {
  /**
   * Webhook payload for abandoned_checkout.detected and abandoned_checkout.recovered
   * events
   */
  export interface Data {
    abandoned_at: string;

    abandonment_reason: 'payment_failed' | 'checkout_incomplete';

    /**
     * Brand id this abandoned checkout belongs to
     */
    brand_id: string;

    customer_id: string;

    payment_id: string;

    status: 'abandoned' | 'recovering' | 'recovered' | 'exhausted' | 'opted_out';

    recovered_payment_id?: string | null;
  }
}

export interface CheckoutSessionBlockedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The payload of a `checkout_session.blocked` webhook.
   */
  data: CheckoutSessionBlockedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.blocked';
}

export namespace CheckoutSessionBlockedWebhookEvent {
  /**
   * The payload of a `checkout_session.blocked` webhook.
   */
  export interface Data {
    checkout_session_id: string;

    /**
     * The reason that the checkout cannot start a live payment.
     */
    message: string;

    /**
     * The origin host that the session has when Dodo Payments sends the webhook. When
     * the host of `return_url` is the reason, it is that host, and `message` tells
     * this. Null when the checkout has no host, or has a host of Dodo Payments, a host
     * of a site for links (for example `l.instagram.com`) or a private address. After
     * the refusal, a page load from a different site can set the host, if the session
     * had no host or a host of Dodo Payments.
     */
    domain?: string | null;
  }
}

export interface CheckoutSessionCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  data: CheckoutSessionCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.created';
}

export namespace CheckoutSessionCreatedWebhookEvent {
  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  export interface Data {
    billing_address: Data.BillingAddress;

    checkout_session_id: string;

    created_at: string;

    discount_codes: Array<string>;

    expires_at: string;

    /**
     * The source of a checkout session.
     */
    origin: 'merchant' | 'recovery' | 'dunning';

    product_cart: Array<Data.ProductCart>;

    session_type: 'one_time' | 'subscription';

    /**
     * The state of a checkout session for a webhook.
     */
    status: 'open' | 'paid' | 'expired';

    updated_at: string;

    billing_currency?: MiscAPI.Currency | null;

    /**
     * The email that the buyer entered, else the email that the merchant set.
     */
    customer_email?: string | null;

    customer_id?: string | null;

    /**
     * The name that the buyer entered, else the name that the merchant set.
     */
    customer_name?: string | null;

    metadata?: unknown;

    /**
     * The payment that decides the outcome of the session: a succeeded payment, else
     * the newest attempt.
     */
    payment_id?: string | null;

    payment_status?: PaymentsAPI.IntentStatus | null;
  }

  export namespace Data {
    export interface BillingAddress {
      city?: string | null;

      /**
       * ISO country code alpha2 variant
       */
      country?: MiscAPI.CountryCode | null;

      state?: string | null;

      street?: string | null;

      zipcode?: string | null;
    }

    /**
     * One product line of a checkout session.
     */
    export interface ProductCart {
      product_id: string;

      quantity: number;

      /**
       * The amount that the merchant set for a pay-what-you-want product.
       */
      amount?: number | null;
    }
  }
}

export interface CheckoutSessionExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  data: CheckoutSessionExpiredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.expired';
}

export namespace CheckoutSessionExpiredWebhookEvent {
  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  export interface Data {
    billing_address: Data.BillingAddress;

    checkout_session_id: string;

    created_at: string;

    discount_codes: Array<string>;

    expires_at: string;

    /**
     * The source of a checkout session.
     */
    origin: 'merchant' | 'recovery' | 'dunning';

    product_cart: Array<Data.ProductCart>;

    session_type: 'one_time' | 'subscription';

    /**
     * The state of a checkout session for a webhook.
     */
    status: 'open' | 'paid' | 'expired';

    updated_at: string;

    billing_currency?: MiscAPI.Currency | null;

    /**
     * The email that the buyer entered, else the email that the merchant set.
     */
    customer_email?: string | null;

    customer_id?: string | null;

    /**
     * The name that the buyer entered, else the name that the merchant set.
     */
    customer_name?: string | null;

    metadata?: unknown;

    /**
     * The payment that decides the outcome of the session: a succeeded payment, else
     * the newest attempt.
     */
    payment_id?: string | null;

    payment_status?: PaymentsAPI.IntentStatus | null;
  }

  export namespace Data {
    export interface BillingAddress {
      city?: string | null;

      /**
       * ISO country code alpha2 variant
       */
      country?: MiscAPI.CountryCode | null;

      state?: string | null;

      street?: string | null;

      zipcode?: string | null;
    }

    /**
     * One product line of a checkout session.
     */
    export interface ProductCart {
      product_id: string;

      quantity: number;

      /**
       * The amount that the merchant set for a pay-what-you-want product.
       */
      amount?: number | null;
    }
  }
}

export interface CheckoutSessionUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  data: CheckoutSessionUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'checkout_session.updated';
}

export namespace CheckoutSessionUpdatedWebhookEvent {
  /**
   * The webhook payload of a checkout session. It has no phone number and no tax ID.
   */
  export interface Data {
    billing_address: Data.BillingAddress;

    checkout_session_id: string;

    created_at: string;

    discount_codes: Array<string>;

    expires_at: string;

    /**
     * The source of a checkout session.
     */
    origin: 'merchant' | 'recovery' | 'dunning';

    product_cart: Array<Data.ProductCart>;

    session_type: 'one_time' | 'subscription';

    /**
     * The state of a checkout session for a webhook.
     */
    status: 'open' | 'paid' | 'expired';

    updated_at: string;

    billing_currency?: MiscAPI.Currency | null;

    /**
     * The email that the buyer entered, else the email that the merchant set.
     */
    customer_email?: string | null;

    customer_id?: string | null;

    /**
     * The name that the buyer entered, else the name that the merchant set.
     */
    customer_name?: string | null;

    metadata?: unknown;

    /**
     * The payment that decides the outcome of the session: a succeeded payment, else
     * the newest attempt.
     */
    payment_id?: string | null;

    payment_status?: PaymentsAPI.IntentStatus | null;
  }

  export namespace Data {
    export interface BillingAddress {
      city?: string | null;

      /**
       * ISO country code alpha2 variant
       */
      country?: MiscAPI.CountryCode | null;

      state?: string | null;

      street?: string | null;

      zipcode?: string | null;
    }

    /**
     * One product line of a checkout session.
     */
    export interface ProductCart {
      product_id: string;

      quantity: number;

      /**
       * The amount that the merchant set for a pay-what-you-want product.
       */
      amount?: number | null;
    }
  }
}

export interface CreditAddedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.added';
}

export interface CreditAutoTopUpFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  data: CreditAutoTopUpFailedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.auto_top_up.failed';
}

export namespace CreditAutoTopUpFailedWebhookEvent {
  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  export interface Data {
    /**
     * Brand id of the subscription
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    subscription_id: string;

    /**
     * The charged amount in minor units of `currency`.
     */
    amount?: number | null;

    /**
     * The credits of the refill. Null when no charge was written.
     */
    credits?: string | null;

    currency?: MiscAPI.Currency | null;

    /**
     * The reason of the processor for a failed charge.
     */
    failure_reason?: string | null;

    invoice_id?: string | null;

    payment_id?: string | null;
  }
}

export interface CreditAutoTopUpSucceededWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  data: CreditAutoTopUpSucceededWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.auto_top_up.succeeded';
}

export namespace CreditAutoTopUpSucceededWebhookEvent {
  /**
   * Webhook payload for credit.auto_top_up.succeeded and credit.auto_top_up.failed
   * events
   */
  export interface Data {
    /**
     * Brand id of the subscription
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    subscription_id: string;

    /**
     * The charged amount in minor units of `currency`.
     */
    amount?: number | null;

    /**
     * The credits of the refill. Null when no charge was written.
     */
    credits?: string | null;

    currency?: MiscAPI.Currency | null;

    /**
     * The reason of the processor for a failed charge.
     */
    failure_reason?: string | null;

    invoice_id?: string | null;

    payment_id?: string | null;
  }
}

export interface CreditBalanceLowWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for credit.balance_low event
   */
  data: CreditBalanceLowWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.balance_low';
}

export namespace CreditBalanceLowWebhookEvent {
  /**
   * Webhook payload for credit.balance_low event
   */
  export interface Data {
    available_balance: string;

    /**
     * Brand id this credit entitlement belongs to
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    subscription_credits_amount: string;

    subscription_id: string;

    threshold_amount: string;

    threshold_percent: number;
  }
}

export interface CreditDeductedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.deducted';
}

export interface CreditExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.expired';
}

export interface CreditManualAdjustmentWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.manual_adjustment';
}

export interface CreditOverageChargedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.overage_charged';
}

export interface CreditOverageResetWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.overage_reset';
}

export interface CreditRolledOverWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.rolled_over';
}

export interface CreditRolloverForfeitedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Response for a ledger entry
   */
  data: BalancesAPI.CreditLedgerEntry;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'credit.rollover_forfeited';
}

export interface CustomerCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: CustomersAPI.Customer;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'customer.created';
}

export interface CustomerUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: CustomersAPI.Customer;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'customer.updated';
}

export interface DiscountCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  data: DiscountCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'discount.created';
}

export namespace DiscountCreatedWebhookEvent {
  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  export interface Data extends DiscountsAPI.Discount {
    /**
     * The time when the merchant deleted the discount. Null for a live discount.
     */
    deleted_at?: string | null;
  }
}

export interface DiscountDeletedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  data: DiscountDeletedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'discount.deleted';
}

export namespace DiscountDeletedWebhookEvent {
  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  export interface Data extends DiscountsAPI.Discount {
    /**
     * The time when the merchant deleted the discount. Null for a live discount.
     */
    deleted_at?: string | null;
  }
}

export interface DiscountUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  data: DiscountUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'discount.updated';
}

export namespace DiscountUpdatedWebhookEvent {
  /**
   * A discount, with `deleted_at`. A deleted discount still loads.
   */
  export interface Data extends DiscountsAPI.Discount {
    /**
     * The time when the merchant deleted the discount. Null for a live discount.
     */
    deleted_at?: string | null;
  }
}

export interface DisputeAcceptedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.accepted';
}

export interface DisputeCancelledWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.cancelled';
}

export interface DisputeChallengedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.challenged';
}

export interface DisputeExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.expired';
}

export interface DisputeLostWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.lost';
}

export interface DisputeOpenedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.opened';
}

export interface DisputeWonWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: DisputesAPI.Dispute;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dispute.won';
}

export interface DunningRecoveredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  data: DunningRecoveredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dunning.recovered';
}

export namespace DunningRecoveredWebhookEvent {
  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  export interface Data {
    /**
     * Brand id this dunning attempt belongs to
     */
    brand_id: string;

    created_at: string;

    customer_id: string;

    status: 'recovering' | 'recovered' | 'exhausted';

    subscription_id: string;

    trigger_state: 'on_hold' | 'cancelled' | 'past_due';

    payment_id?: string | null;
  }
}

export interface DunningStartedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  data: DunningStartedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'dunning.started';
}

export namespace DunningStartedWebhookEvent {
  /**
   * Webhook payload for dunning.started and dunning.recovered events
   */
  export interface Data {
    /**
     * Brand id this dunning attempt belongs to
     */
    brand_id: string;

    created_at: string;

    customer_id: string;

    status: 'recovering' | 'recovered' | 'exhausted';

    subscription_id: string;

    trigger_state: 'on_hold' | 'cancelled' | 'past_due';

    payment_id?: string | null;
  }
}

export interface EntitlementGrantCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.created';
}

export interface EntitlementGrantDeliveredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.delivered';
}

export interface EntitlementGrantFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.failed';
}

export interface EntitlementGrantRevokedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  data: GrantsAPI.EntitlementGrant;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'entitlement_grant.revoked';
}

export interface InvoiceFinalizedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.finalized';
}

export interface InvoiceMarkedUncollectableWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.marked_uncollectable';
}

export interface InvoicePaidWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.paid';
}

export interface InvoicePastDueWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.past_due';
}

export interface InvoicePaymentFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.payment_failed';
}

export interface InvoiceReopenedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.reopened';
}

export interface InvoiceSentWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.sent';
}

export interface InvoiceVoidedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  data: InvoicesAPI.Invoice;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'invoice.voided';
}

export interface LicenseKeyCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: LicenseKeysAPI.LicenseKey;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'license_key.created';
}

export interface PaymentCancelledWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.cancelled';
}

export interface PaymentFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.failed';
}

export interface PaymentProcessingWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.processing';
}

export interface PaymentSucceededWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PaymentsAPI.Payment;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payment.succeeded';
}

export interface PayoutCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.created';
}

export namespace PayoutCreatedWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutFailedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.failed';
}

export namespace PayoutFailedWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutInProgressWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutInProgressWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.in_progress';
}

export namespace PayoutInProgressWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutOnHoldWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutOnHoldWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.on_hold';
}

export namespace PayoutOnHoldWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface PayoutSuccessWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: PayoutSuccessWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'payout.success';
}

export namespace PayoutSuccessWebhookEvent {
  export interface Data {
    /**
     * The total amount of the payout.
     */
    amount: number;

    /**
     * The unique identifier of the business associated with the payout.
     */
    business_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    chargebacks: number;

    /**
     * The timestamp when the payout was created, in UTC.
     */
    created_at: string;

    /**
     * The currency of the payout, represented as an ISO 4217 currency code.
     */
    currency: MiscAPI.Currency;

    /**
     * The fee charged for processing the payout.
     */
    fee: number;

    /**
     * The payment method used for the payout (e.g., bank transfer, card, etc.).
     */
    payment_method: string;

    /**
     * The unique identifier of the payout.
     */
    payout_id: string;

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    refunds: number;

    /**
     * The current status of the payout.
     */
    status: 'not_initiated' | 'in_progress' | 'on_hold' | 'failed' | 'success';

    /**
     * @deprecated Use the v3 payout breakup endpoints instead. Will be removed in a
     * future release.
     */
    tax: number;

    /**
     * The timestamp when the payout was last updated, in UTC.
     */
    updated_at: string;

    /**
     * The name of the payout recipient or purpose.
     */
    name?: string | null;

    /**
     * The URL of the document associated with the payout.
     */
    payout_document_url?: string | null;

    /**
     * Any additional remarks or notes associated with the payout.
     */
    remarks?: string | null;
  }
}

export interface ProductCreatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  data: ProductCreatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'product.created';
}

export namespace ProductCreatedWebhookEvent {
  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  export interface Data extends ProductsAPI.Product {
    /**
     * `true` when the merchant archived the product.
     */
    is_archived: boolean;
  }
}

export interface ProductUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  data: ProductUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'product.updated';
}

export namespace ProductUpdatedWebhookEvent {
  /**
   * A product, with `is_archived`. An archived product still loads.
   */
  export interface Data extends ProductsAPI.Product {
    /**
     * `true` when the merchant archived the product.
     */
    is_archived: boolean;
  }
}

export interface RefundFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: RefundsAPI.Refund;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'refund.failed';
}

export interface RefundSucceededWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  data: RefundsAPI.Refund;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'refund.succeeded';
}

export interface SubscriptionActiveWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionActiveWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.active';
}

export namespace SubscriptionActiveWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionCancelledWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionCancelledWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.cancelled';
}

export namespace SubscriptionCancelledWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionExpiredWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionExpiredWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.expired';
}

export namespace SubscriptionExpiredWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionFailedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionFailedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.failed';
}

export namespace SubscriptionFailedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionOnHoldWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionOnHoldWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.on_hold';
}

export namespace SubscriptionOnHoldWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPastDueWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPastDueWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.past_due';
}

export namespace SubscriptionPastDueWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPausedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPausedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.paused';
}

export namespace SubscriptionPausedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPaymentMethodInactiveWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPaymentMethodInactiveWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.payment_method_inactive';
}

export namespace SubscriptionPaymentMethodInactiveWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionPlanChangedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionPlanChangedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.plan_changed';
}

export namespace SubscriptionPlanChangedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionReactivatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionReactivatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.reactivated';
}

export namespace SubscriptionReactivatedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionRenewedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionRenewedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.renewed';
}

export namespace SubscriptionRenewedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUnpausedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUnpausedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.unpaused';
}

export namespace SubscriptionUnpausedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUpcomingResumeWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUpcomingResumeWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.upcoming_resume';
}

export namespace SubscriptionUpcomingResumeWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUpdatePaymentMethodWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUpdatePaymentMethodWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.update_payment_method';
}

export namespace SubscriptionUpdatePaymentMethodWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export interface SubscriptionUpdatedWebhookEvent {
  /**
   * The business identifier
   */
  business_id: string;

  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  data: SubscriptionUpdatedWebhookEvent.Data;

  /**
   * The timestamp of when the event occurred
   */
  timestamp: string;

  /**
   * The event type
   */
  type: 'subscription.updated';
}

export namespace SubscriptionUpdatedWebhookEvent {
  /**
   * Subscription payload sent on a webhook. It carries every field of
   * `SubscriptionResponse`, plus the grace-period deadline.
   */
  export interface Data extends SubscriptionsAPI.Subscription {
    /**
     * Time when the grace period ends. The subscription moves to `on_hold` or to
     * `cancelled` at this time.
     *
     * Read in the same query as the rest of the payload, so it always comes from the
     * row snapshot that produced `status`. It is set whenever the subscription sits in
     * a window at that moment. A delayed event of another type therefore carries the
     * deadline too, next to a `past_due` status.
     */
    past_due_ends_at?: string | null;

    /**
     * Identifier of the payment that caused this event. It is set only for
     * `subscription.renewed`. It is null for all other subscription events.
     */
    payment_id?: string | null;
  }
}

export type UnsafeUnwrapWebhookEvent =
  | AbandonedCheckoutDetectedWebhookEvent
  | AbandonedCheckoutRecoveredWebhookEvent
  | CheckoutSessionBlockedWebhookEvent
  | CheckoutSessionCreatedWebhookEvent
  | CheckoutSessionExpiredWebhookEvent
  | CheckoutSessionUpdatedWebhookEvent
  | CreditAddedWebhookEvent
  | CreditAutoTopUpFailedWebhookEvent
  | CreditAutoTopUpSucceededWebhookEvent
  | CreditBalanceLowWebhookEvent
  | CreditDeductedWebhookEvent
  | CreditExpiredWebhookEvent
  | CreditManualAdjustmentWebhookEvent
  | CreditOverageChargedWebhookEvent
  | CreditOverageResetWebhookEvent
  | CreditRolledOverWebhookEvent
  | CreditRolloverForfeitedWebhookEvent
  | CustomerCreatedWebhookEvent
  | CustomerUpdatedWebhookEvent
  | DiscountCreatedWebhookEvent
  | DiscountDeletedWebhookEvent
  | DiscountUpdatedWebhookEvent
  | DisputeAcceptedWebhookEvent
  | DisputeCancelledWebhookEvent
  | DisputeChallengedWebhookEvent
  | DisputeExpiredWebhookEvent
  | DisputeLostWebhookEvent
  | DisputeOpenedWebhookEvent
  | DisputeWonWebhookEvent
  | DunningRecoveredWebhookEvent
  | DunningStartedWebhookEvent
  | EntitlementGrantCreatedWebhookEvent
  | EntitlementGrantDeliveredWebhookEvent
  | EntitlementGrantFailedWebhookEvent
  | EntitlementGrantRevokedWebhookEvent
  | InvoiceFinalizedWebhookEvent
  | InvoiceMarkedUncollectableWebhookEvent
  | InvoicePaidWebhookEvent
  | InvoicePastDueWebhookEvent
  | InvoicePaymentFailedWebhookEvent
  | InvoiceReopenedWebhookEvent
  | InvoiceSentWebhookEvent
  | InvoiceVoidedWebhookEvent
  | LicenseKeyCreatedWebhookEvent
  | PaymentCancelledWebhookEvent
  | PaymentFailedWebhookEvent
  | PaymentProcessingWebhookEvent
  | PaymentSucceededWebhookEvent
  | PayoutCreatedWebhookEvent
  | PayoutFailedWebhookEvent
  | PayoutInProgressWebhookEvent
  | PayoutOnHoldWebhookEvent
  | PayoutSuccessWebhookEvent
  | ProductCreatedWebhookEvent
  | ProductUpdatedWebhookEvent
  | RefundFailedWebhookEvent
  | RefundSucceededWebhookEvent
  | SubscriptionActiveWebhookEvent
  | SubscriptionCancelledWebhookEvent
  | SubscriptionExpiredWebhookEvent
  | SubscriptionFailedWebhookEvent
  | SubscriptionOnHoldWebhookEvent
  | SubscriptionPastDueWebhookEvent
  | SubscriptionPausedWebhookEvent
  | SubscriptionPaymentMethodInactiveWebhookEvent
  | SubscriptionPlanChangedWebhookEvent
  | SubscriptionReactivatedWebhookEvent
  | SubscriptionRenewedWebhookEvent
  | SubscriptionUnpausedWebhookEvent
  | SubscriptionUpcomingResumeWebhookEvent
  | SubscriptionUpdatePaymentMethodWebhookEvent
  | SubscriptionUpdatedWebhookEvent;

export type UnwrapWebhookEvent =
  | AbandonedCheckoutDetectedWebhookEvent
  | AbandonedCheckoutRecoveredWebhookEvent
  | CheckoutSessionBlockedWebhookEvent
  | CheckoutSessionCreatedWebhookEvent
  | CheckoutSessionExpiredWebhookEvent
  | CheckoutSessionUpdatedWebhookEvent
  | CreditAddedWebhookEvent
  | CreditAutoTopUpFailedWebhookEvent
  | CreditAutoTopUpSucceededWebhookEvent
  | CreditBalanceLowWebhookEvent
  | CreditDeductedWebhookEvent
  | CreditExpiredWebhookEvent
  | CreditManualAdjustmentWebhookEvent
  | CreditOverageChargedWebhookEvent
  | CreditOverageResetWebhookEvent
  | CreditRolledOverWebhookEvent
  | CreditRolloverForfeitedWebhookEvent
  | CustomerCreatedWebhookEvent
  | CustomerUpdatedWebhookEvent
  | DiscountCreatedWebhookEvent
  | DiscountDeletedWebhookEvent
  | DiscountUpdatedWebhookEvent
  | DisputeAcceptedWebhookEvent
  | DisputeCancelledWebhookEvent
  | DisputeChallengedWebhookEvent
  | DisputeExpiredWebhookEvent
  | DisputeLostWebhookEvent
  | DisputeOpenedWebhookEvent
  | DisputeWonWebhookEvent
  | DunningRecoveredWebhookEvent
  | DunningStartedWebhookEvent
  | EntitlementGrantCreatedWebhookEvent
  | EntitlementGrantDeliveredWebhookEvent
  | EntitlementGrantFailedWebhookEvent
  | EntitlementGrantRevokedWebhookEvent
  | InvoiceFinalizedWebhookEvent
  | InvoiceMarkedUncollectableWebhookEvent
  | InvoicePaidWebhookEvent
  | InvoicePastDueWebhookEvent
  | InvoicePaymentFailedWebhookEvent
  | InvoiceReopenedWebhookEvent
  | InvoiceSentWebhookEvent
  | InvoiceVoidedWebhookEvent
  | LicenseKeyCreatedWebhookEvent
  | PaymentCancelledWebhookEvent
  | PaymentFailedWebhookEvent
  | PaymentProcessingWebhookEvent
  | PaymentSucceededWebhookEvent
  | PayoutCreatedWebhookEvent
  | PayoutFailedWebhookEvent
  | PayoutInProgressWebhookEvent
  | PayoutOnHoldWebhookEvent
  | PayoutSuccessWebhookEvent
  | ProductCreatedWebhookEvent
  | ProductUpdatedWebhookEvent
  | RefundFailedWebhookEvent
  | RefundSucceededWebhookEvent
  | SubscriptionActiveWebhookEvent
  | SubscriptionCancelledWebhookEvent
  | SubscriptionExpiredWebhookEvent
  | SubscriptionFailedWebhookEvent
  | SubscriptionOnHoldWebhookEvent
  | SubscriptionPastDueWebhookEvent
  | SubscriptionPausedWebhookEvent
  | SubscriptionPaymentMethodInactiveWebhookEvent
  | SubscriptionPlanChangedWebhookEvent
  | SubscriptionReactivatedWebhookEvent
  | SubscriptionRenewedWebhookEvent
  | SubscriptionUnpausedWebhookEvent
  | SubscriptionUpcomingResumeWebhookEvent
  | SubscriptionUpdatePaymentMethodWebhookEvent
  | SubscriptionUpdatedWebhookEvent;

export interface WebhookListParams extends CursorPagePaginationParams {}

export interface WebhookCreateParams {
  /**
   * Url of the webhook
   */
  url: string;

  description?: string | null;

  /**
   * Create the webhook in a disabled state.
   *
   * Default is false
   */
  disabled?: boolean | null;

  /**
   * Filter events to the webhook.
   *
   * Webhook event will only be sent for events in the list.
   */
  filter_types?: Array<WebhookEventsAPI.WebhookEventType>;

  /**
   * Custom headers to be passed
   */
  headers?: { [key: string]: string } | null;

  /**
   * The request's idempotency key
   */
  idempotency_key?: string | null;

  /**
   * Metadata to be passed to the webhook Defaut is {}
   */
  metadata?: { [key: string]: string } | null;

  rate_limit?: number | null;
}

export interface WebhookUpdateParams {
  /**
   * Description of the webhook
   */
  description?: string | null;

  /**
   * To Disable the endpoint, set it to true.
   */
  disabled?: boolean | null;

  /**
   * Filter events to the endpoint.
   *
   * Webhook event will only be sent for events in the list.
   */
  filter_types?: Array<WebhookEventsAPI.WebhookEventType> | null;

  /**
   * Metadata
   */
  metadata?: { [key: string]: string } | null;

  /**
   * Rate limit
   */
  rate_limit?: number | null;

  /**
   * Url endpoint
   */
  url?: string | null;
}

Webhooks.Headers = Headers;

export declare namespace Webhooks {
  export {
    type WebhookDetails as WebhookDetails,
    type WebhookRetrieveSecretResponse as WebhookRetrieveSecretResponse,
    type AbandonedCheckoutDetectedWebhookEvent as AbandonedCheckoutDetectedWebhookEvent,
    type AbandonedCheckoutRecoveredWebhookEvent as AbandonedCheckoutRecoveredWebhookEvent,
    type CheckoutSessionBlockedWebhookEvent as CheckoutSessionBlockedWebhookEvent,
    type CheckoutSessionCreatedWebhookEvent as CheckoutSessionCreatedWebhookEvent,
    type CheckoutSessionExpiredWebhookEvent as CheckoutSessionExpiredWebhookEvent,
    type CheckoutSessionUpdatedWebhookEvent as CheckoutSessionUpdatedWebhookEvent,
    type CreditAddedWebhookEvent as CreditAddedWebhookEvent,
    type CreditAutoTopUpFailedWebhookEvent as CreditAutoTopUpFailedWebhookEvent,
    type CreditAutoTopUpSucceededWebhookEvent as CreditAutoTopUpSucceededWebhookEvent,
    type CreditBalanceLowWebhookEvent as CreditBalanceLowWebhookEvent,
    type CreditDeductedWebhookEvent as CreditDeductedWebhookEvent,
    type CreditExpiredWebhookEvent as CreditExpiredWebhookEvent,
    type CreditManualAdjustmentWebhookEvent as CreditManualAdjustmentWebhookEvent,
    type CreditOverageChargedWebhookEvent as CreditOverageChargedWebhookEvent,
    type CreditOverageResetWebhookEvent as CreditOverageResetWebhookEvent,
    type CreditRolledOverWebhookEvent as CreditRolledOverWebhookEvent,
    type CreditRolloverForfeitedWebhookEvent as CreditRolloverForfeitedWebhookEvent,
    type CustomerCreatedWebhookEvent as CustomerCreatedWebhookEvent,
    type CustomerUpdatedWebhookEvent as CustomerUpdatedWebhookEvent,
    type DiscountCreatedWebhookEvent as DiscountCreatedWebhookEvent,
    type DiscountDeletedWebhookEvent as DiscountDeletedWebhookEvent,
    type DiscountUpdatedWebhookEvent as DiscountUpdatedWebhookEvent,
    type DisputeAcceptedWebhookEvent as DisputeAcceptedWebhookEvent,
    type DisputeCancelledWebhookEvent as DisputeCancelledWebhookEvent,
    type DisputeChallengedWebhookEvent as DisputeChallengedWebhookEvent,
    type DisputeExpiredWebhookEvent as DisputeExpiredWebhookEvent,
    type DisputeLostWebhookEvent as DisputeLostWebhookEvent,
    type DisputeOpenedWebhookEvent as DisputeOpenedWebhookEvent,
    type DisputeWonWebhookEvent as DisputeWonWebhookEvent,
    type DunningRecoveredWebhookEvent as DunningRecoveredWebhookEvent,
    type DunningStartedWebhookEvent as DunningStartedWebhookEvent,
    type EntitlementGrantCreatedWebhookEvent as EntitlementGrantCreatedWebhookEvent,
    type EntitlementGrantDeliveredWebhookEvent as EntitlementGrantDeliveredWebhookEvent,
    type EntitlementGrantFailedWebhookEvent as EntitlementGrantFailedWebhookEvent,
    type EntitlementGrantRevokedWebhookEvent as EntitlementGrantRevokedWebhookEvent,
    type InvoiceFinalizedWebhookEvent as InvoiceFinalizedWebhookEvent,
    type InvoiceMarkedUncollectableWebhookEvent as InvoiceMarkedUncollectableWebhookEvent,
    type InvoicePaidWebhookEvent as InvoicePaidWebhookEvent,
    type InvoicePastDueWebhookEvent as InvoicePastDueWebhookEvent,
    type InvoicePaymentFailedWebhookEvent as InvoicePaymentFailedWebhookEvent,
    type InvoiceReopenedWebhookEvent as InvoiceReopenedWebhookEvent,
    type InvoiceSentWebhookEvent as InvoiceSentWebhookEvent,
    type InvoiceVoidedWebhookEvent as InvoiceVoidedWebhookEvent,
    type LicenseKeyCreatedWebhookEvent as LicenseKeyCreatedWebhookEvent,
    type PaymentCancelledWebhookEvent as PaymentCancelledWebhookEvent,
    type PaymentFailedWebhookEvent as PaymentFailedWebhookEvent,
    type PaymentProcessingWebhookEvent as PaymentProcessingWebhookEvent,
    type PaymentSucceededWebhookEvent as PaymentSucceededWebhookEvent,
    type PayoutCreatedWebhookEvent as PayoutCreatedWebhookEvent,
    type PayoutFailedWebhookEvent as PayoutFailedWebhookEvent,
    type PayoutInProgressWebhookEvent as PayoutInProgressWebhookEvent,
    type PayoutOnHoldWebhookEvent as PayoutOnHoldWebhookEvent,
    type PayoutSuccessWebhookEvent as PayoutSuccessWebhookEvent,
    type ProductCreatedWebhookEvent as ProductCreatedWebhookEvent,
    type ProductUpdatedWebhookEvent as ProductUpdatedWebhookEvent,
    type RefundFailedWebhookEvent as RefundFailedWebhookEvent,
    type RefundSucceededWebhookEvent as RefundSucceededWebhookEvent,
    type SubscriptionActiveWebhookEvent as SubscriptionActiveWebhookEvent,
    type SubscriptionCancelledWebhookEvent as SubscriptionCancelledWebhookEvent,
    type SubscriptionExpiredWebhookEvent as SubscriptionExpiredWebhookEvent,
    type SubscriptionFailedWebhookEvent as SubscriptionFailedWebhookEvent,
    type SubscriptionOnHoldWebhookEvent as SubscriptionOnHoldWebhookEvent,
    type SubscriptionPastDueWebhookEvent as SubscriptionPastDueWebhookEvent,
    type SubscriptionPausedWebhookEvent as SubscriptionPausedWebhookEvent,
    type SubscriptionPaymentMethodInactiveWebhookEvent as SubscriptionPaymentMethodInactiveWebhookEvent,
    type SubscriptionPlanChangedWebhookEvent as SubscriptionPlanChangedWebhookEvent,
    type SubscriptionReactivatedWebhookEvent as SubscriptionReactivatedWebhookEvent,
    type SubscriptionRenewedWebhookEvent as SubscriptionRenewedWebhookEvent,
    type SubscriptionUnpausedWebhookEvent as SubscriptionUnpausedWebhookEvent,
    type SubscriptionUpcomingResumeWebhookEvent as SubscriptionUpcomingResumeWebhookEvent,
    type SubscriptionUpdatePaymentMethodWebhookEvent as SubscriptionUpdatePaymentMethodWebhookEvent,
    type SubscriptionUpdatedWebhookEvent as SubscriptionUpdatedWebhookEvent,
    type UnsafeUnwrapWebhookEvent as UnsafeUnwrapWebhookEvent,
    type UnwrapWebhookEvent as UnwrapWebhookEvent,
    type WebhookDetailsCursorPagePagination as WebhookDetailsCursorPagePagination,
    type WebhookListParams as WebhookListParams,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookUpdateParams as WebhookUpdateParams,
  };

  export {
    Headers as Headers,
    type HeaderRetrieveResponse as HeaderRetrieveResponse,
    type HeaderUpdateParams as HeaderUpdateParams,
  };
}
