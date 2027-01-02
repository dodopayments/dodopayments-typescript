// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as LicenseKeysAPI from './license-keys';
import * as MiscAPI from './misc';
import * as PaymentsAPI from './payments';
import * as RefundsAPI from './refunds';
import * as SubscriptionsAPI from './subscriptions';
import * as BalancesAPI from './credit-entitlements/balances';
import * as CustomersAPI from './customers/customers';
import * as DiscountsAPI from './discounts/discounts';
import * as DisputesAPI from './disputes/disputes';
import * as GrantsAPI from './entitlements/grants';
import * as InvoicesAPI from './invoices/invoices';
import * as ProductsAPI from './products/products';

export class WebhookEvents extends APIResource {}

/**
 * Event types for Dodo events
 */
export type WebhookEventType =
  | 'payment.succeeded'
  | 'payment.failed'
  | 'payment.processing'
  | 'payment.cancelled'
  | 'refund.succeeded'
  | 'refund.failed'
  | 'dispute.opened'
  | 'dispute.expired'
  | 'dispute.accepted'
  | 'dispute.cancelled'
  | 'dispute.challenged'
  | 'dispute.won'
  | 'dispute.lost'
  | 'subscription.active'
  | 'subscription.renewed'
  | 'subscription.on_hold'
  | 'subscription.past_due'
  | 'subscription.paused'
  | 'subscription.unpaused'
  | 'subscription.cancelled'
  | 'subscription.failed'
  | 'subscription.expired'
  | 'subscription.plan_changed'
  | 'subscription.updated'
  | 'subscription.update_payment_method'
  | 'subscription.payment_method_inactive'
  | 'subscription.upcoming_resume'
  | 'invoice.finalized'
  | 'invoice.sent'
  | 'invoice.paid'
  | 'invoice.payment_failed'
  | 'invoice.past_due'
  | 'invoice.reopened'
  | 'invoice.voided'
  | 'invoice.marked_uncollectable'
  | 'license_key.created'
  | 'payout.created'
  | 'payout.on_hold'
  | 'payout.in_progress'
  | 'payout.failed'
  | 'payout.success'
  | 'credit.added'
  | 'credit.deducted'
  | 'credit.expired'
  | 'credit.rolled_over'
  | 'credit.rollover_forfeited'
  | 'credit.overage_charged'
  | 'credit.overage_reset'
  | 'credit.manual_adjustment'
  | 'credit.balance_low'
  | 'credit.auto_top_up.succeeded'
  | 'credit.auto_top_up.failed'
  | 'abandoned_checkout.detected'
  | 'abandoned_checkout.recovered'
  | 'checkout_session.blocked'
  | 'checkout_session.created'
  | 'checkout_session.updated'
  | 'checkout_session.expired'
  | 'customer.created'
  | 'customer.updated'
  | 'product.created'
  | 'product.updated'
  | 'discount.created'
  | 'discount.updated'
  | 'discount.deleted'
  | 'subscription.reactivated'
  | 'dunning.started'
  | 'dunning.recovered'
  | 'entitlement_grant.created'
  | 'entitlement_grant.delivered'
  | 'entitlement_grant.failed'
  | 'entitlement_grant.revoked';

export interface WebhookPayload {
  business_id: string;

  /**
   * The latest data at the time of delivery attempt
   */
  data:
    | WebhookPayload.Payment
    | WebhookPayload.Subscription
    | WebhookPayload.Refund
    | WebhookPayload.Dispute
    | WebhookPayload.LicenseKey
    | WebhookPayload.Payout
    | WebhookPayload.CreditLedgerEntry
    | WebhookPayload.CreditBalanceLow
    | WebhookPayload.CreditAutoTopUp
    | WebhookPayload.AbandonedCheckout
    | WebhookPayload.DunningAttempt
    | WebhookPayload.EntitlementGrant
    | WebhookPayload.Invoice
    | WebhookPayload.CheckoutSessionBlocked
    | WebhookPayload.CheckoutSession
    | WebhookPayload.Customer
    | WebhookPayload.Product
    | WebhookPayload.Discount;

  /**
   * The timestamp of when the event occurred (not necessarily the same of when it
   * was delivered)
   */
  timestamp: string;

  /**
   * Event types for Dodo events
   */
  type: WebhookEventType;
}

export namespace WebhookPayload {
  export interface Payment extends PaymentsAPI.Payment {
    payload_type: 'Payment';
  }

  /**
   * Response struct representing subscription details
   */
  export interface Subscription extends SubscriptionsAPI.Subscription {
    payload_type: 'Subscription';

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

  export interface Refund extends RefundsAPI.Refund {
    payload_type: 'Refund';
  }

  export interface Dispute extends DisputesAPI.GetDispute {
    payload_type: 'Dispute';
  }

  export interface LicenseKey extends LicenseKeysAPI.LicenseKey {
    payload_type: 'LicenseKey';
  }

  export interface Payout {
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

    payload_type: 'Payout';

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

  /**
   * Response for a ledger entry
   */
  export interface CreditLedgerEntry extends BalancesAPI.CreditLedgerEntry {
    payload_type: 'CreditLedgerEntry';
  }

  export interface CreditBalanceLow {
    available_balance: string;

    /**
     * Brand id this credit entitlement belongs to
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    payload_type: 'CreditBalanceLow';

    subscription_credits_amount: string;

    subscription_id: string;

    threshold_amount: string;

    threshold_percent: number;
  }

  export interface CreditAutoTopUp {
    /**
     * Brand id of the subscription
     */
    brand_id: string;

    credit_entitlement_id: string;

    credit_entitlement_name: string;

    customer_id: string;

    payload_type: 'CreditAutoTopUp';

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

  export interface AbandonedCheckout {
    abandoned_at: string;

    abandonment_reason: 'payment_failed' | 'checkout_incomplete';

    /**
     * Brand id this abandoned checkout belongs to
     */
    brand_id: string;

    customer_id: string;

    payload_type: 'AbandonedCheckout';

    payment_id: string;

    status: 'abandoned' | 'recovering' | 'recovered' | 'exhausted' | 'opted_out';

    recovered_payment_id?: string | null;
  }

  export interface DunningAttempt {
    /**
     * Brand id this dunning attempt belongs to
     */
    brand_id: string;

    created_at: string;

    customer_id: string;

    payload_type: 'DunningAttempt';

    status: 'recovering' | 'recovered' | 'exhausted';

    subscription_id: string;

    trigger_state: 'on_hold' | 'cancelled' | 'past_due';

    payment_id?: string | null;
  }

  /**
   * Detailed view of a single entitlement grant: who it's for, its lifecycle state,
   * and any integration-specific delivery payload.
   */
  export interface EntitlementGrant extends GrantsAPI.EntitlementGrant {
    payload_type: 'EntitlementGrant';
  }

  /**
   * An invoice-led invoice. Every read and every `invoice.*` webhook uses this
   * schema.
   */
  export interface Invoice extends InvoicesAPI.Invoice {
    payload_type: 'Invoice';
  }

  export interface CheckoutSessionBlocked {
    checkout_session_id: string;

    /**
     * The reason that the checkout cannot start a live payment.
     */
    message: string;

    payload_type: 'CheckoutSessionBlocked';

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

  export interface CheckoutSession {
    billing_address: CheckoutSession.BillingAddress;

    checkout_session_id: string;

    created_at: string;

    discount_codes: Array<string>;

    expires_at: string;

    /**
     * The source of a checkout session.
     */
    origin: 'merchant' | 'recovery' | 'dunning';

    payload_type: 'CheckoutSession';

    product_cart: Array<CheckoutSession.ProductCart>;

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

  export namespace CheckoutSession {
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

  export interface Customer extends CustomersAPI.Customer {
    payload_type: 'Customer';
  }

  export interface Product extends ProductsAPI.Product {
    /**
     * `true` when the merchant archived the product.
     */
    is_archived: boolean;

    payload_type: 'Product';
  }

  export interface Discount extends DiscountsAPI.Discount {
    payload_type: 'Discount';

    /**
     * The time when the merchant deleted the discount. Null for a live discount.
     */
    deleted_at?: string | null;
  }
}

export declare namespace WebhookEvents {
  export { type WebhookEventType as WebhookEventType, type WebhookPayload as WebhookPayload };
}
