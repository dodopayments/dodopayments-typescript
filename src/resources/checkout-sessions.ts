// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as CheckoutSessionsAPI from './checkout-sessions';
import * as MiscAPI from './misc';
import * as PaymentsAPI from './payments';
import * as SubscriptionsAPI from './subscriptions';
import * as AddonsAPI from './addons/addons';
import * as DiscountsAPI from './discounts/discounts';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class CheckoutSessions extends APIResource {
  /**
   * @example
   * ```ts
   * const checkoutSessionResponse =
   *   await client.checkoutSessions.create({
   *     product_cart: [
   *       { product_id: 'product_id', quantity: 0 },
   *     ],
   *   });
   * ```
   */
  create(body: CheckoutSessionCreateParams, options?: RequestOptions): APIPromise<CheckoutSessionResponse> {
    return this._client.post('/checkouts', { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const checkoutSessionStatus =
   *   await client.checkoutSessions.retrieve(
   *     'cks_n010SZaY4NXc7F1ck3Tq1',
   *   );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<CheckoutSessionStatus> {
    return this._client.get(path`/checkouts/${id}`, options);
  }

  /**
   * @example
   * ```ts
   * const response = await client.checkoutSessions.preview({
   *   product_cart: [{ product_id: 'product_id', quantity: 0 }],
   * });
   * ```
   */
  preview(
    params: CheckoutSessionPreviewParams,
    options?: RequestOptions,
  ): APIPromise<CheckoutSessionPreviewResponse> {
    const { locale, ...body } = params;
    return this._client.post('/checkouts/preview', { query: { locale }, body, ...options });
  }

  /**
   * @example
   * ```ts
   * const checkoutSessionStatus =
   *   await client.checkoutSessions.expire(
   *     'cks_n010SZaY4NXc7F1ck3Tq1',
   *   );
   * ```
   */
  expire(id: string, options?: RequestOptions): APIPromise<CheckoutSessionStatus> {
    return this._client.post(path`/checkouts/${id}/expire`, options);
  }
}

/**
 * One code that changed a line, for the quote.
 */
export interface AppliedDiscount {
  /**
   * The amount of the code: basis points for `percentage`, subunits for `flat`.
   */
  amount: number;

  /**
   * The deduction of this code on this line, in the response currency. The quote
   * rounds each deduction alone. After a currency conversion or an adaptive fee, the
   * sum can differ from the line discount by the rounding of the unit prices.
   */
  amount_saved: number;

  code: string;

  discount_id: string;

  /**
   * `percentage` or `flat`.
   */
  type: DiscountsAPI.DiscountType;

  /**
   * The number of cycles of the code. `None` applies to each renewal.
   */
  cycles?: number | null;
}

/**
 * One add-on of a checkout session line.
 */
export interface CheckoutAddon {
  addon_id: string;

  /**
   * Number of units of this addon.
   */
  quantity: number;

  /**
   * The maximum quantity of this add-on for this session, for one unit of the
   * product. It replaces the add-on maximum. Omit it to keep the add-on maximum.
   */
  max_quantity?: number | null;

  /**
   * The minimum quantity of this add-on for this session, for one unit of the
   * product. It replaces the add-on minimum. Omit it to keep the add-on minimum.
   */
  min_quantity?: number | null;
}

export interface CheckoutSessionBillingAddress {
  /**
   * Two-letter ISO country code (ISO 3166-1 alpha-2)
   */
  country: MiscAPI.CountryCode;

  /**
   * City name
   */
  city?: string | null;

  /**
   * State or province name
   */
  state?: string | null;

  /**
   * Street address including house number and unit/apartment if applicable
   */
  street?: string | null;

  /**
   * Postal code or ZIP code
   */
  zipcode?: string | null;
}

export interface CheckoutSessionCustomization {
  /**
   * Which checkout the buyer sees. `express` always uses the single-page checkout,
   * whatever the value of `feature_flags.single_page`.
   *
   * Default is `standard`
   */
  checkout_variant?: 'standard' | 'express';

  /**
   * Force the checkout interface to render in a specific language (e.g. `en`, `es`)
   */
  force_language?: string | null;

  /**
   * How the Google Pay button looks in a single-page checkout. `logo_only` hides the
   * saved cards that Google can show on the button. It does not change the payment.
   *
   * Default is `standard`
   */
  google_pay_button_style?: 'standard' | 'logo_only';

  /**
   * How a single-page checkout shows the payment methods. Set it only with
   * `feature_flags.single_page: true`. Otherwise, Dodo Payments can ignore it or
   * refuse the request.
   *
   * If you do not set it, Dodo Payments selects the layout.
   */
  payment_method_layout?: 'accordion' | 'tabs' | null;

  /**
   * Show a discount code field in an inline single-page checkout. Inline checkouts
   * have no order summary, so the field is off unless you enable it here. It has no
   * effect when `feature_flags.allow_discount_code` is false, or outside an inline
   * single-page checkout.
   *
   * Default is false
   */
  show_inline_discount_input?: boolean;

  /**
   * Show the payment methods that are not express (wallet) methods in an express
   * checkout. It has no effect when `checkout_variant` is `standard`.
   *
   * Default is true
   */
  show_non_express_payment_methods?: boolean;

  /**
   * Show on demand tag
   *
   * This field has no effect, because the checkout does not show the on-demand tag.
   *
   * Default is true
   */
  show_on_demand_tag?: boolean;

  /**
   * Show order details by default
   *
   * Default is true
   */
  show_order_details?: boolean;

  /**
   * Theme of the page (determines which mode - light/dark/system - to use)
   *
   * If not provided, uses the business-configured theme from business_themes table.
   */
  theme?: 'dark' | 'light' | 'system' | null;

  /**
   * Optional custom theme configuration with colors for light and dark modes
   */
  theme_config?: ThemeConfig | null;
}

export interface CheckoutSessionFlags {
  /**
   * if customer is allowed to change currency, set it to true
   *
   * Default is true
   */
  allow_currency_selection?: boolean;

  /**
   * If true, the customer can supply or edit the business name associated with the
   * tax id during checkout. Works independently of `allow_customer_editing_tax_id` —
   * either flag (or `allow_tax_id`) is sufficient to let the customer override the
   * session's business name. Typically set together with
   * `allow_customer_editing_tax_id`.
   *
   * Default is false
   */
  allow_customer_editing_business_name?: boolean;

  allow_customer_editing_city?: boolean;

  allow_customer_editing_country?: boolean;

  allow_customer_editing_email?: boolean;

  allow_customer_editing_name?: boolean;

  allow_customer_editing_state?: boolean;

  allow_customer_editing_street?: boolean;

  allow_customer_editing_tax_id?: boolean;

  allow_customer_editing_zipcode?: boolean;

  /**
   * If the customer is allowed to apply discount code, set it to true.
   *
   * If this flag is false, the customer cannot change the discount codes. The
   * discount codes that you give when you create the session still apply.
   *
   * Default is true
   */
  allow_discount_code?: boolean;

  /**
   * If true, the customer can add or remove addons on a subscription product during
   * checkout.
   *
   * Default is false
   */
  allow_editing_addons?: boolean;

  /**
   * If phone number is collected from customer, set it to rue
   *
   * Default is true
   */
  allow_phone_number_collection?: boolean;

  /**
   * If the customer is allowed to add tax id, set it to true
   *
   * Default is true
   */
  allow_tax_id?: boolean;

  /**
   * Set to true if a new customer object should be created. By default email is used
   * to find an existing customer to attach the session to
   *
   * Default is false
   */
  always_create_new_customer?: boolean;

  /**
   * If true, redirects the customer immediately after payment completion
   *
   * Default is false
   */
  redirect_immediately?: boolean;

  /**
   * If true, the customer must give the name on the card to pay by card. Apple Pay
   * and Google Pay also collect the payer name, and the payment stores it as the
   * card holder name. The checkout page enforces this. Other payment methods ignore
   * it.
   *
   * Default is false
   */
  require_cardholder_name?: boolean;

  /**
   * If true, the customer must provide a phone number to complete checkout. Requires
   * `allow_phone_number_collection` to also be true.
   *
   * Default is false
   */
  require_phone_number?: boolean;

  /**
   * If true, the customer must give a tax id to check out as a business. A tax id is
   * the GST number in India, or the VAT number in the EU. You must also set
   * `allow_tax_id` to true.
   *
   * On the checkout page, this field does not change checkout for a customer who
   * buys as an individual.
   *
   * A `confirm: true` request skips the checkout page. The request must contain
   * `tax_id`.
   *
   * Default is false
   */
  require_tax_id?: boolean;

  /**
   * If true, the checkout page shows a checkbox for each brand of the purchase with
   * policy links. Set the links with `PUT /brands/{id}/policies`. The customer must
   * tick each checkbox before the payment. Dodo records each acceptance with the
   * payment.
   *
   * A minimum of one brand of the checkout must have policy links. You cannot use
   * this flag with `confirm: true`.
   *
   * Default is false
   */
  require_terms_acceptance?: boolean;

  /**
   * If true, the session uses the single-page checkout flow. The page initializes
   * the payment at load time and confirms it in place, with no separate payment
   * page.
   *
   * If false, the session uses the two-page flow.
   *
   * If you do not set it, Dodo Payments selects the flow for the session.
   */
  single_page?: boolean;
}

export interface CheckoutSessionRequest {
  /**
   * The products of the checkout. A cart holds at most 20 of them, one-time and
   * subscription products together. An empty cart is valid for the
   * product-collection flow, where the customer chooses the product later.
   */
  product_cart: Array<ProductItemReq>;

  /**
   * Customers will never see payment methods that are not in this list. However,
   * adding a method here does not guarantee customers will see it. Availability
   * still depends on other factors (e.g., customer location, merchant settings).
   *
   * Disclaimar: Always provide 'credit' and 'debit' as a fallback. If all payment
   * methods are unavailable, checkout session will fail.
   */
  allowed_payment_method_types?: Array<PaymentsAPI.PaymentMethodTypes> | null;

  /**
   * Billing address information for the session
   */
  billing_address?: CheckoutSessionBillingAddress | null;

  /**
   * The currency to charge the customer in.
   *
   * Adaptive pricing must be enabled for the business. The customer then pays in
   * this currency. If you do not set it, the currency comes from the billing
   * country.
   *
   * If adaptive pricing is disabled, the API discards this field. The currency then
   * comes from the product price, or from the billing country.
   */
  billing_currency?: MiscAPI.Currency | null;

  /**
   * The URL to redirect the customer if they cancel or go back from the checkout. If
   * not provided, the back button will not be displayed.
   */
  cancel_url?: string | null;

  /**
   * If confirm is true, all the details will be finalized. If required data is
   * missing, an API error is thrown.
   */
  confirm?: boolean;

  /**
   * Custom fields to collect from customer during checkout (max 5 fields)
   */
  custom_fields?: Array<CustomField> | null;

  /**
   * Customer details for the session
   */
  customer?: PaymentsAPI.CustomerRequest | null;

  /**
   * Optional business / legal name associated with the tax id. When provided
   * together with a valid tax id for a B2B purchase, this name is rendered on the
   * invoice instead of the customer's personal name.
   */
  customer_business_name?: string | null;

  /**
   * Customization for the checkout session page
   */
  customization?: CheckoutSessionCustomization;

  /**
   * @deprecated Use `discount_id` instead.
   */
  discount_code?: string | null;

  /**
   * Stacked discount codes to apply, in order. Max 20. Cannot be used together with
   * discount_code.
   */
  discount_codes?: Array<string> | null;

  feature_flags?: CheckoutSessionFlags;

  /**
   * Override merchant default 3DS behaviour for this session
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
   * Additional metadata associated with the payment. Defaults to empty if not
   * provided.
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * If true, only zipcode is required when confirm is true; other address fields
   * remain optional
   *
   * Default is true when the session uses the single-page flow. Otherwise, default
   * is false.
   */
  minimal_address?: boolean | null;

  /**
   * Optional payment method ID to use for this checkout session. Only allowed when
   * `confirm` is true. If provided, existing customer id must also be provided.
   */
  payment_method_id?: string | null;

  /**
   * Product collection ID for collection-based checkout flow
   */
  product_collection_id?: string | null;

  /**
   * The url to redirect after payment failure or success.
   */
  return_url?: string | null;

  /**
   * The time in minutes from creation until the checkout session expires. The
   * minimum is 15 and the maximum is 1440 (24 hours). The default is 1440. Omit this
   * field when `confirm` is true. It does not change the payment deadline. A payment
   * can finish after `checkout_session.expired`. Always treat `payment.succeeded` as
   * proof of payment.
   */
  session_expires_in_minutes?: number | null;

  /**
   * If true, returns a shortened checkout URL. Defaults to false if not specified.
   */
  short_link?: boolean;

  /**
   * Display saved payment methods of a returning customer False by default
   */
  show_saved_payment_methods?: boolean;

  subscription_data?: SubscriptionData | null;

  /**
   * Tax ID for the customer (e.g. VAT number). Requires billing_address with
   * country.
   */
  tax_id?: string | null;
}

export interface CheckoutSessionResponse {
  /**
   * The ID of the created checkout session
   */
  session_id: string;

  /**
   * Checkout url (None when payment_method_id is provided)
   */
  checkout_url?: string | null;

  /**
   * Client secret used to load the Dodo Payments checkout SDK. Returned when
   * `confirm: true` was passed and a PaymentIntent was created at session-creation
   * time. `None` otherwise.
   */
  client_secret?: string | null;

  /**
   * Underlying payment id when `confirm: true` was passed and a PaymentIntent was
   * created at session-creation time. `None` otherwise.
   */
  payment_id?: string | null;

  /**
   * Publishable key for the Dodo Payments checkout SDK. Returned when
   * `confirm: true` was passed and a PaymentIntent was created at session-creation
   * time. `None` otherwise.
   */
  publishable_key?: string | null;
}

export interface CheckoutSessionStatus {
  /**
   * Id of the checkout session
   */
  id: string;

  /**
   * Created at timestamp
   */
  created_at: string;

  /**
   * The session deadline does not cancel a payment. `payment.succeeded` takes
   * precedence over `checkout_session.expired`.
   */
  expires_at: string;

  /**
   * Customer email: prefers payment's customer, falls back to session
   */
  customer_email?: string | null;

  /**
   * Customer name: prefers payment's customer, falls back to session
   */
  customer_name?: string | null;

  /**
   * Id of the payment created by the checkout sessions.
   *
   * Null if checkout sessions is still at the details collection stage.
   */
  payment_id?: string | null;

  /**
   * status of the payment.
   *
   * Null if checkout sessions is still at the details collection stage.
   */
  payment_status?: PaymentsAPI.IntentStatus | null;
}

/**
 * Definition of a custom field for checkout
 */
export interface CustomField {
  /**
   * Type of field determining validation rules
   */
  field_type: 'text' | 'number' | 'email' | 'url' | 'date' | 'dropdown' | 'boolean';

  /**
   * Unique identifier for this field (used as key in responses)
   */
  key: string;

  /**
   * Display label shown to customer
   */
  label: string;

  /**
   * Options for dropdown type (required for dropdown, ignored for others)
   */
  options?: Array<string> | null;

  /**
   * Placeholder text for the input
   */
  placeholder?: string | null;

  /**
   * Whether this field is required
   */
  required?: boolean;
}

/**
 * The lines that one code of the cart covers.
 */
export interface DiscountCoverage {
  code: string;

  /**
   * Whether a code covers all the lines of its scope.
   */
  covers: 'all' | 'some';
}

export interface ProductItemReq {
  /**
   * unique id of the product
   */
  product_id: string;

  quantity: number;

  /**
   * The add-ons of this product line. A subscription line bills them on each
   * renewal. A one-time line charges them one time.
   */
  addons?: Array<CheckoutAddon> | null;

  /**
   * Amount the customer pays if pay_what_you_want is enabled. If disabled then
   * amount will be ignored Represented in the lowest denomination of the currency
   * (e.g., cents for USD). For example, to charge $1.00, pass `100`. Only applicable
   * for one time payments
   *
   * If amount is not set for pay_what_you_want product, customer is allowed to
   * select the amount.
   */
  amount?: number | null;

  /**
   * Per-checkout-session overrides for credit entitlements already attached to this
   * product. Each entry overrides the `credits_amount` granted by the referenced
   * credit entitlement when this checkout session is fulfilled. The
   * credit_entitlement_id must already be attached to the product.
   */
  credit_entitlements?: Array<ProductItemReq.CreditEntitlement> | null;
}

export namespace ProductItemReq {
  /**
   * Per-checkout-session override for a single credit entitlement attached to a
   * product.
   */
  export interface CreditEntitlement {
    /**
     * ID of the credit entitlement to override. Must already be attached to the
     * product.
     */
    credit_entitlement_id: string;

    /**
     * Number of credits to grant for this checkout session, overriding the
     * product-level `credits_amount` set on the credit entitlement mapping. Must be
     * greater than zero.
     */
    credits_amount: string;
  }
}

export interface SubscriptionData {
  on_demand?: SubscriptionsAPI.OnDemandSubscription | null;

  /**
   * Optional trial period in days If specified, this value overrides the trial
   * period set in the product's price Must be between 0 and 10000 days
   */
  trial_period_days?: number | null;
}

/**
 * Custom theme configuration with colors for light and dark modes.
 */
export interface ThemeConfig {
  /**
   * Dark mode color configuration
   */
  dark?: ThemeModeConfig | null;

  /**
   * URL for the primary font. Must be a valid https:// URL.
   */
  font_primary_url?: string | null;

  /**
   * URL for the secondary font. Must be a valid https:// URL.
   */
  font_secondary_url?: string | null;

  /**
   * Font size for the checkout UI
   */
  font_size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | null;

  /**
   * Font weight for the checkout UI
   */
  font_weight?: 'normal' | 'medium' | 'bold' | 'extraBold' | null;

  /**
   * Light mode color configuration
   */
  light?: ThemeModeConfig | null;

  /**
   * Custom text for the pay button (e.g., "Complete Purchase", "Subscribe Now"). Max
   * 100 characters.
   */
  pay_button_text?: string | null;

  /**
   * Border radius for UI elements. Must be a number followed by px, rem, or em
   * (e.g., "4px", "0.5rem", "1em")
   */
  radius?: string | null;
}

/**
 * Color configuration for a single theme mode (light or dark).
 *
 * All color fields accept standard CSS color formats:
 *
 * - Hex: `#fff`, `#ffffff`, `#ffffffff` (with or without # prefix)
 * - RGB/RGBA: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`
 * - HSL/HSLA: `hsl(120, 100%, 50%)`, `hsla(120, 100%, 50%, 0.5)`
 * - Named colors: `red`, `blue`, `transparent`, etc.
 * - Advanced: `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()`, `color()`
 */
export interface ThemeModeConfig {
  /**
   * Background primary color
   *
   * Examples: `"#ffffff"`, `"rgb(255, 255, 255)"`, `"white"`
   */
  bg_primary?: string | null;

  /**
   * Background secondary color
   */
  bg_secondary?: string | null;

  /**
   * Border primary color
   */
  border_primary?: string | null;

  /**
   * Border secondary color
   */
  border_secondary?: string | null;

  /**
   * Primary button background color
   */
  button_primary?: string | null;

  /**
   * Primary button hover color
   */
  button_primary_hover?: string | null;

  /**
   * Secondary button background color
   */
  button_secondary?: string | null;

  /**
   * Secondary button hover color
   */
  button_secondary_hover?: string | null;

  /**
   * Primary button text color
   */
  button_text_primary?: string | null;

  /**
   * Secondary button text color
   */
  button_text_secondary?: string | null;

  /**
   * Input focus border color
   */
  input_focus_border?: string | null;

  /**
   * Text error color
   */
  text_error?: string | null;

  /**
   * Text placeholder color
   */
  text_placeholder?: string | null;

  /**
   * Text primary color
   */
  text_primary?: string | null;

  /**
   * Text secondary color
   */
  text_secondary?: string | null;

  /**
   * Text success color
   */
  text_success?: string | null;
}

/**
 * The quote of a session, and the merchant data that only the preview shows.
 */
export interface CheckoutSessionPreviewResponse {
  /**
   * Billing country
   */
  billing_country: MiscAPI.CountryCode;

  /**
   * Currency in which the calculations were made
   */
  currency: MiscAPI.Currency;

  /**
   * Breakup of the current payment
   */
  current_breakup: CheckoutSessionPreviewResponse.CurrentBreakup;

  /**
   * Whether the payment will be routed through the merchant's own processor (BYOP).
   * True when the session's business has a BYOP route configured for the billing
   * country; in that case the quoted amounts exclude Dodo-computed tax because the
   * merchant is MoR and owns tax.
   */
  is_byop: boolean;

  /**
   * False when the customer can confirm this session with no card: a one-time cart
   * whose total due today is 0, or a subscription cart that passes the card-optional
   * gate. True for every other cart.
   */
  payment_method_required: boolean;

  /**
   * The total product cart
   */
  product_cart: Array<CheckoutSessionPreviewResponse.ProductCart>;

  /**
   * Total calculate price of the product cart
   */
  total_price: number;

  /**
   * The lines that each code covers. Absent when the add-on discounts are off.
   */
  discount_coverage?: Array<DiscountCoverage> | null;

  /**
   * The codes that reached `usage_limit` only because unpaid payments hold uses of
   * them. A new customer cannot redeem such a code.
   */
  discount_holds?: Array<CheckoutSessionPreviewResponse.DiscountHold>;

  /**
   * The renewals of the subscription, one item each time a code ends. Empty for a
   * cart of more than one subscription: `subscriptions` gives the renewals of each
   * one. Absent when the add-on discounts are off.
   */
  future_payments?: Array<SubscriptionsAPI.FuturePayment> | null;

  /**
   * The upcoming billing date for subscriptions, computed relative to now: with a
   * trial it is `now + trial_period_days`, otherwise `now + payment frequency`.
   * `None` for one-time-only carts. This is a preview estimate; the authoritative
   * value is set when the subscription activates. For a cart of more than one
   * subscription, this is the earliest date of the cart. `subscriptions` gives the
   * date of each subscription.
   */
  next_billing_date?: string | null;

  /**
   * Breakup of recurring payments (None for one-time only)
   */
  recurring_breakup?: CheckoutSessionPreviewResponse.RecurringBreakup | null;

  /**
   * One entry for each subscription of a cart that holds more than one. Each
   * subscription renews on its own schedule, so the checkout shows each one here.
   */
  subscriptions?: Array<CheckoutSessionPreviewResponse.Subscription> | null;

  /**
   * Registered business name from the official registry (EU/GB/AU) when found
   */
  tax_id_business_name?: string | null;

  /**
   * Error message if tax ID validation failed
   */
  tax_id_err_msg?: string | null;

  /**
   * The matched tax ID notation (e.g. "VAT Number", "GSTIN") when valid
   */
  tax_id_format_name?: string | null;

  /**
   * Total tax
   */
  total_tax?: number | null;

  /**
   * Per-unit trial amount after discounts, in the price currency's minor units
   * (pre-quantity, pre-tax; see `current_breakup` for the taxed total due today).
   * Only present for a paid trial; `None` for a free trial or no trial. Always
   * `None` for a cart of more than one subscription.
   */
  trial_amount?: number | null;

  /**
   * Effective trial duration in days for the subscription line, when there's a trial
   * (free or paid). `None` if no subscription or no trial. Always `None` for a cart
   * of more than one subscription. Read the trial of each subscription from
   * `subscriptions`.
   */
  trial_period_days?: number | null;
}

export namespace CheckoutSessionPreviewResponse {
  /**
   * Breakup of the current payment
   */
  export interface CurrentBreakup {
    /**
     * Total discount amount
     */
    discount: number;

    /**
     * Subtotal before discount (pre-tax original prices)
     */
    subtotal: number;

    /**
     * Total amount to be charged (final amount after all calculations)
     */
    total_amount: number;

    /**
     * Total tax amount
     */
    tax?: number | null;
  }

  export interface ProductCart {
    /**
     * Credit entitlements that will be granted upon purchase
     */
    credit_entitlements: Array<ProductCart.CreditEntitlement>;

    /**
     * the currency in which the calculatiosn were made
     */
    currency: MiscAPI.Currency;

    /**
     * discounted price
     */
    discounted_price: number;

    /**
     * Whether this is a subscription product (affects tax calculation in breakup)
     */
    is_subscription: boolean;

    is_usage_based: boolean;

    meters: Array<ProductCart.Meter>;

    /**
     * the product currency
     */
    og_currency: MiscAPI.Currency;

    /**
     * original price of the product
     */
    og_price: number;

    /**
     * unique id of the product
     */
    product_id: string;

    /**
     * Quanitity
     */
    quantity: number;

    /**
     * tax category
     */
    tax_category: MiscAPI.TaxCategory;

    /**
     * Whether tax is included in the price
     */
    tax_inclusive: boolean;

    /**
     * tax rate
     */
    tax_rate: number;

    addons?: Array<ProductCart.Addon> | null;

    /**
     * The codes that reduce the product line, with the deduction of each code on the
     * line. Absent when the add-on discounts are off.
     */
    applied_discounts?: Array<CheckoutSessionsAPI.AppliedDiscount> | null;

    description?: string | null;

    /**
     * Percentage rate (basis points) of the applicable percentage code; null for flat
     * codes (their deduction is `og_price - discounted_price`).
     */
    discount_amount?: number | null;

    /**
     * number of cycles the discount will apply
     */
    discount_cycle?: number | null;

    /**
     * The monthly equivalent of the yearly unit price after discounts, in minor units
     * of `currency`. Only the hosted checkout sets it, when the business shows yearly
     * plans as monthly. The value is only for display. The order summary shows the
     * amounts that we charge.
     */
    monthly_equivalent?: number | null;

    /**
     * name of the product
     */
    name?: string | null;

    /**
     * The saving of all the applied discount codes together, in basis points of the
     * unit price before the codes, rounded down. Null when no code changes the price.
     */
    stacked_discount_bps?: number | null;

    /**
     * total tax
     */
    tax?: number | null;
  }

  export namespace ProductCart {
    /**
     * Minimal credit entitlement info shown at checkout — what credits the customer
     * will receive
     */
    export interface CreditEntitlement {
      /**
       * ID of the credit entitlement
       */
      credit_entitlement_id: string;

      /**
       * Name of the credit entitlement
       */
      credit_entitlement_name: string;

      /**
       * Unit label (e.g. "API Calls", "Tokens")
       */
      credit_entitlement_unit: string;

      /**
       * Number of credits granted
       */
      credits_amount: string;

      /**
       * Price of each credit used beyond the balance. Null when overage is not billed.
       */
      overage?: CreditEntitlement.Overage | null;
    }

    export namespace CreditEntitlement {
      /**
       * Price of each credit used beyond the balance. Null when overage is not billed.
       */
      export interface Overage {
        currency: MiscAPI.Currency;

        /**
         * Price of one credit, in the lowest denomination of `currency`
         */
        price_per_unit: string;
      }
    }

    export interface Meter {
      measurement_unit: string;

      name: string;

      price_per_unit: string;

      /**
       * The credit entitlement that the usage draws from. Null when the meter bills in
       * money.
       */
      credit_entitlement_id?: string | null;

      description?: string | null;

      free_threshold?: number | null;

      /**
       * Number of meter units that use one credit
       */
      meter_units_per_credit?: string | null;
    }

    export interface Addon {
      addon_id: string;

      currency: MiscAPI.Currency;

      discounted_price: number;

      /**
       * True when one more unit of this addon puts the cart above the cart value limit
       * of the business. False when the limit does not apply to the business.
       */
      max_quantity_reached: boolean;

      name: string;

      og_currency: MiscAPI.Currency;

      og_price: number;

      /**
       * The pricing model of the addon.
       */
      pricing_model: AddonsAPI.AddonPricingModel;

      quantity: number;

      /**
       * Per-unit price in `currency`, converted and adaptive-priced but pre-tax and
       * pre-discount (both depend on quantity and the rest of the cart). Set even when
       * `quantity` is 0, so the checkout page can price the addon before the buyer has
       * selected any.
       */
      single_quantity_price: number;

      /**
       * Represents the different categories of taxation applicable to various products
       * and services.
       */
      tax_category: MiscAPI.TaxCategory;

      tax_inclusive: boolean;

      tax_rate: number;

      /**
       * The codes that reduce this add-on line, with the deduction of each code on the
       * line. Absent when the add-on discounts are off.
       */
      applied_discounts?: Array<CheckoutSessionsAPI.AppliedDiscount> | null;

      /**
       * The trial end, when the add-on bills from the trial end: an At trial end add-on
       * of a subscription in a trial. Absent in each other case.
       */
      billing_starts_at?: string | null;

      description?: string | null;

      /**
       * Percentage rate (basis points) of the applicable percentage code; null for flat
       * codes (their deduction is `og_price - discounted_price`).
       */
      discount_amount?: number | null;

      /**
       * The tiers that set the line price, in the addon currency. Absent for a flat
       * addon.
       */
      price_breakdown?: AddonsAPI.PriceBreakdown | null;

      tax?: number | null;
    }
  }

  /**
   * A discount code that holds of unpaid payments fill.
   */
  export interface DiscountHold {
    code: string;

    discount_id: string;

    /**
     * The uses that unpaid payments and open invoices hold now.
     */
    times_reserved: number;

    times_used: number;

    usage_limit: number;
  }

  /**
   * Breakup of recurring payments (None for one-time only)
   */
  export interface RecurringBreakup {
    /**
     * Total discount amount
     */
    discount: number;

    /**
     * Subtotal before discount (pre-tax original prices)
     */
    subtotal: number;

    /**
     * Total recurring amount including tax
     */
    total_amount: number;

    /**
     * Total tax on recurring payments
     */
    tax?: number | null;
  }

  /**
   * The quote of one subscription in a cart of several.
   */
  export interface Subscription {
    /**
     * The amount this subscription charges today, including tax.
     */
    amount_due_now: number;

    /**
     * The subscription product.
     */
    product_id: string;

    /**
     * The amount of each renewal, including tax.
     */
    recurring_amount: number;

    /**
     * The lines of this subscription that each code covers. Absent when the add-on
     * discounts are off.
     */
    discount_coverage?: Array<CheckoutSessionsAPI.DiscountCoverage> | null;

    /**
     * The renewals of this subscription, one item each time a code ends. Absent when
     * the add-on discounts are off.
     */
    future_payments?: Array<SubscriptionsAPI.FuturePayment> | null;

    /**
     * A preview of the first renewal date. The date is set when the subscription
     * activates.
     */
    next_billing_date?: string | null;

    /**
     * The tax in `recurring_amount`.
     */
    recurring_tax?: number | null;

    /**
     * The tax in `amount_due_now`.
     */
    tax_due_now?: number | null;

    /**
     * The trial duration in days. `None` when the subscription has no trial.
     */
    trial_period_days?: number | null;
  }
}

export interface CheckoutSessionCreateParams {
  /**
   * The products of the checkout. A cart holds at most 20 of them, one-time and
   * subscription products together. An empty cart is valid for the
   * product-collection flow, where the customer chooses the product later.
   */
  product_cart: Array<ProductItemReq>;

  /**
   * Customers will never see payment methods that are not in this list. However,
   * adding a method here does not guarantee customers will see it. Availability
   * still depends on other factors (e.g., customer location, merchant settings).
   *
   * Disclaimar: Always provide 'credit' and 'debit' as a fallback. If all payment
   * methods are unavailable, checkout session will fail.
   */
  allowed_payment_method_types?: Array<PaymentsAPI.PaymentMethodTypes> | null;

  /**
   * Billing address information for the session
   */
  billing_address?: CheckoutSessionBillingAddress | null;

  /**
   * The currency to charge the customer in.
   *
   * Adaptive pricing must be enabled for the business. The customer then pays in
   * this currency. If you do not set it, the currency comes from the billing
   * country.
   *
   * If adaptive pricing is disabled, the API discards this field. The currency then
   * comes from the product price, or from the billing country.
   */
  billing_currency?: MiscAPI.Currency | null;

  /**
   * The URL to redirect the customer if they cancel or go back from the checkout. If
   * not provided, the back button will not be displayed.
   */
  cancel_url?: string | null;

  /**
   * If confirm is true, all the details will be finalized. If required data is
   * missing, an API error is thrown.
   */
  confirm?: boolean;

  /**
   * Custom fields to collect from customer during checkout (max 5 fields)
   */
  custom_fields?: Array<CustomField> | null;

  /**
   * Customer details for the session
   */
  customer?: PaymentsAPI.CustomerRequest | null;

  /**
   * Optional business / legal name associated with the tax id. When provided
   * together with a valid tax id for a B2B purchase, this name is rendered on the
   * invoice instead of the customer's personal name.
   */
  customer_business_name?: string | null;

  /**
   * Customization for the checkout session page
   */
  customization?: CheckoutSessionCustomization;

  /**
   * @deprecated Use `discount_id` instead.
   */
  discount_code?: string | null;

  /**
   * Stacked discount codes to apply, in order. Max 20. Cannot be used together with
   * discount_code.
   */
  discount_codes?: Array<string> | null;

  feature_flags?: CheckoutSessionFlags;

  /**
   * Override merchant default 3DS behaviour for this session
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
   * Additional metadata associated with the payment. Defaults to empty if not
   * provided.
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * If true, only zipcode is required when confirm is true; other address fields
   * remain optional
   *
   * Default is true when the session uses the single-page flow. Otherwise, default
   * is false.
   */
  minimal_address?: boolean | null;

  /**
   * Optional payment method ID to use for this checkout session. Only allowed when
   * `confirm` is true. If provided, existing customer id must also be provided.
   */
  payment_method_id?: string | null;

  /**
   * Product collection ID for collection-based checkout flow
   */
  product_collection_id?: string | null;

  /**
   * The url to redirect after payment failure or success.
   */
  return_url?: string | null;

  /**
   * The time in minutes from creation until the checkout session expires. The
   * minimum is 15 and the maximum is 1440 (24 hours). The default is 1440. Omit this
   * field when `confirm` is true. It does not change the payment deadline. A payment
   * can finish after `checkout_session.expired`. Always treat `payment.succeeded` as
   * proof of payment.
   */
  session_expires_in_minutes?: number | null;

  /**
   * If true, returns a shortened checkout URL. Defaults to false if not specified.
   */
  short_link?: boolean;

  /**
   * Display saved payment methods of a returning customer False by default
   */
  show_saved_payment_methods?: boolean;

  subscription_data?: SubscriptionData | null;

  /**
   * Tax ID for the customer (e.g. VAT number). Requires billing_address with
   * country.
   */
  tax_id?: string | null;
}

export interface CheckoutSessionPreviewParams {
  /**
   * Body param: The products of the checkout. A cart holds at most 20 of them,
   * one-time and subscription products together. An empty cart is valid for the
   * product-collection flow, where the customer chooses the product later.
   */
  product_cart: Array<ProductItemReq>;

  /**
   * Query param: Shows the translated name, description and unit of the catalog
   * entities in this locale. The value must be a code from `GET /locales`, for
   * example `fr`. A field with no translation, an unknown code, or no code shows the
   * base text.
   *
   * Do not send a text from a localized response back in a create or update request.
   * The base text then changes to the translated text.
   */
  locale?: string;

  /**
   * Body param: Customers will never see payment methods that are not in this list.
   * However, adding a method here does not guarantee customers will see it.
   * Availability still depends on other factors (e.g., customer location, merchant
   * settings).
   *
   * Disclaimar: Always provide 'credit' and 'debit' as a fallback. If all payment
   * methods are unavailable, checkout session will fail.
   */
  allowed_payment_method_types?: Array<PaymentsAPI.PaymentMethodTypes> | null;

  /**
   * Body param: Billing address information for the session
   */
  billing_address?: CheckoutSessionBillingAddress | null;

  /**
   * Body param: The currency to charge the customer in.
   *
   * Adaptive pricing must be enabled for the business. The customer then pays in
   * this currency. If you do not set it, the currency comes from the billing
   * country.
   *
   * If adaptive pricing is disabled, the API discards this field. The currency then
   * comes from the product price, or from the billing country.
   */
  billing_currency?: MiscAPI.Currency | null;

  /**
   * Body param: The URL to redirect the customer if they cancel or go back from the
   * checkout. If not provided, the back button will not be displayed.
   */
  cancel_url?: string | null;

  /**
   * Body param: If confirm is true, all the details will be finalized. If required
   * data is missing, an API error is thrown.
   */
  confirm?: boolean;

  /**
   * Body param: Custom fields to collect from customer during checkout (max 5
   * fields)
   */
  custom_fields?: Array<CustomField> | null;

  /**
   * Body param: Customer details for the session
   */
  customer?: PaymentsAPI.CustomerRequest | null;

  /**
   * Body param: Optional business / legal name associated with the tax id. When
   * provided together with a valid tax id for a B2B purchase, this name is rendered
   * on the invoice instead of the customer's personal name.
   */
  customer_business_name?: string | null;

  /**
   * Body param: Customization for the checkout session page
   */
  customization?: CheckoutSessionCustomization;

  /**
   * @deprecated Use `discount_id` instead.
   */
  discount_code?: string | null;

  /**
   * Body param: Stacked discount codes to apply, in order. Max 20. Cannot be used
   * together with discount_code.
   */
  discount_codes?: Array<string> | null;

  /**
   * Body param
   */
  feature_flags?: CheckoutSessionFlags;

  /**
   * Body param: Override merchant default 3DS behaviour for this session
   */
  force_3ds?: boolean | null;

  /**
   * Body param: Override the merchant-level mandate floor (in INR paise) for INR
   * e-mandates on Indian-card recurring payments. The mandate amount sent to the
   * processor is `max(this_floor, actual_billing_amount)`, so this is effectively
   * the customer-facing authorization ceiling whenever billing is lower. When unset,
   * the merchant setting applies; when that's also unset, the system default of
   * ₹15,000 applies.
   */
  mandate_min_amount_inr_paise?: number | null;

  /**
   * Body param: Additional metadata associated with the payment. Defaults to empty
   * if not provided.
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * Body param: If true, only zipcode is required when confirm is true; other
   * address fields remain optional
   *
   * Default is true when the session uses the single-page flow. Otherwise, default
   * is false.
   */
  minimal_address?: boolean | null;

  /**
   * Body param: Optional payment method ID to use for this checkout session. Only
   * allowed when `confirm` is true. If provided, existing customer id must also be
   * provided.
   */
  payment_method_id?: string | null;

  /**
   * Body param: Product collection ID for collection-based checkout flow
   */
  product_collection_id?: string | null;

  /**
   * Body param: The url to redirect after payment failure or success.
   */
  return_url?: string | null;

  /**
   * Body param: The time in minutes from creation until the checkout session
   * expires. The minimum is 15 and the maximum is 1440 (24 hours). The default
   * is 1440. Omit this field when `confirm` is true. It does not change the payment
   * deadline. A payment can finish after `checkout_session.expired`. Always treat
   * `payment.succeeded` as proof of payment.
   */
  session_expires_in_minutes?: number | null;

  /**
   * Body param: If true, returns a shortened checkout URL. Defaults to false if not
   * specified.
   */
  short_link?: boolean;

  /**
   * Body param: Display saved payment methods of a returning customer False by
   * default
   */
  show_saved_payment_methods?: boolean;

  /**
   * Body param
   */
  subscription_data?: SubscriptionData | null;

  /**
   * Body param: Tax ID for the customer (e.g. VAT number). Requires billing_address
   * with country.
   */
  tax_id?: string | null;
}

export declare namespace CheckoutSessions {
  export {
    type AppliedDiscount as AppliedDiscount,
    type CheckoutAddon as CheckoutAddon,
    type CheckoutSessionBillingAddress as CheckoutSessionBillingAddress,
    type CheckoutSessionCustomization as CheckoutSessionCustomization,
    type CheckoutSessionFlags as CheckoutSessionFlags,
    type CheckoutSessionRequest as CheckoutSessionRequest,
    type CheckoutSessionResponse as CheckoutSessionResponse,
    type CheckoutSessionStatus as CheckoutSessionStatus,
    type CustomField as CustomField,
    type DiscountCoverage as DiscountCoverage,
    type ProductItemReq as ProductItemReq,
    type SubscriptionData as SubscriptionData,
    type ThemeConfig as ThemeConfig,
    type ThemeModeConfig as ThemeModeConfig,
    type CheckoutSessionPreviewResponse as CheckoutSessionPreviewResponse,
    type CheckoutSessionCreateParams as CheckoutSessionCreateParams,
    type CheckoutSessionPreviewParams as CheckoutSessionPreviewParams,
  };
}
