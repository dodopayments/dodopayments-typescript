// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ProductsAPI from './products';
import * as MiscAPI from '../misc';
import * as SubscriptionsAPI from '../subscriptions';
import * as CreditEntitlementsAPI from '../credit-entitlements/credit-entitlements';
import * as EntitlementsAPI from '../entitlements/entitlements';
import * as ImagesAPI from './images';
import { ImageUpdateParams, ImageUpdateResponse, Images } from './images';
import * as LocalizedPricesAPI from './localized-prices';
import {
  ListLocalizedPricesResponse,
  LocalizedPrice,
  LocalizedPriceArchiveParams,
  LocalizedPriceCreateParams,
  LocalizedPriceRetrieveParams,
  LocalizedPriceUpdateParams,
  LocalizedPrices,
  PricingMode,
} from './localized-prices';
import * as ShortLinksAPI from './short-links';
import {
  ShortLinkCreateParams,
  ShortLinkCreateResponse,
  ShortLinkListParams,
  ShortLinkListResponse,
  ShortLinkListResponsesDefaultPageNumberPagination,
  ShortLinks,
} from './short-links';
import * as TranslationsAPI from './translations';
import {
  ProductTranslation,
  ProductTranslationsListResponse,
  TranslationDeleteParams,
  TranslationListParams,
  TranslationUpdateParams,
  Translations,
} from './translations';
import { APIPromise } from '../../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Products extends APIResource {
  translations: TranslationsAPI.Translations = new TranslationsAPI.Translations(this._client);
  images: ImagesAPI.Images = new ImagesAPI.Images(this._client);
  shortLinks: ShortLinksAPI.ShortLinks = new ShortLinksAPI.ShortLinks(this._client);
  localizedPrices: LocalizedPricesAPI.LocalizedPrices = new LocalizedPricesAPI.LocalizedPrices(this._client);

  /**
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const productListResponse of client.products.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ProductListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ProductListResponsesDefaultPageNumberPagination, ProductListResponse> {
    return this._client.getAPIList('/products', DefaultPageNumberPagination<ProductListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * @example
   * ```ts
   * const product = await client.products.create({
   *   name: 'name',
   *   price: {
   *     currency: 'AED',
   *     price: 0,
   *     type: 'one_time_price',
   *   },
   *   tax_category: 'digital_products',
   * });
   * ```
   */
  create(body: ProductCreateParams, options?: RequestOptions): APIPromise<Product> {
    return this._client.post('/products', { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const product = await client.products.retrieve(
   *   'pdt_R8AWMPiV8RyJElcCKvAID',
   * );
   * ```
   */
  retrieve(
    id: string,
    query: ProductRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Product> {
    return this._client.get(path`/products/${id}`, { query, ...options });
  }

  /**
   * @example
   * ```ts
   * await client.products.update('pdt_R8AWMPiV8RyJElcCKvAID');
   * ```
   */
  update(id: string, body: ProductUpdateParams, options?: RequestOptions): APIPromise<void> {
    return this._client.patch(path`/products/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * @example
   * ```ts
   * await client.products.archive('pdt_R8AWMPiV8RyJElcCKvAID');
   * ```
   */
  archive(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/products/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * @example
   * ```ts
   * await client.products.unarchive(
   *   'pdt_R8AWMPiV8RyJElcCKvAID',
   * );
   * ```
   */
  unarchive(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/products/${id}/unarchive`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * @example
   * ```ts
   * const response = await client.products.updateFiles(
   *   'pdt_R8AWMPiV8RyJElcCKvAID',
   *   { file_name: 'file_name' },
   * );
   * ```
   */
  updateFiles(
    id: string,
    body: ProductUpdateFilesParams,
    options?: RequestOptions,
  ): APIPromise<ProductUpdateFilesResponse> {
    return this._client.put(path`/products/${id}/files`, { body, ...options });
  }
}

export type ProductListResponsesDefaultPageNumberPagination =
  DefaultPageNumberPagination<ProductListResponse>;

export interface AddMeterToPrice {
  meter_id: string;

  /**
   * Optional credit entitlement ID to link this meter to for credit-based billing
   */
  credit_entitlement_id?: string | null;

  /**
   * Meter description. Will ignored on Request, but will be shown in response
   */
  description?: string | null;

  free_threshold?: number | null;

  /**
   * Meter measurement unit. Will ignored on Request, but will be shown in response
   */
  measurement_unit?: string | null;

  /**
   * Number of meter units that equal one credit. Required when credit_entitlement_id
   * is set.
   */
  meter_units_per_credit?: string | null;

  /**
   * Meter name. Will ignored on Request, but will be shown in response
   */
  name?: string | null;

  /**
   * The price per unit in lowest denomination. Must be greater than zero. Supports
   * up to 5 digits before decimal point and 12 decimal places.
   */
  price_per_unit?: string | null;
}

/**
 * Request struct for attaching a credit entitlement to a product
 */
export interface AttachCreditEntitlement {
  /**
   * ID of the credit entitlement to attach
   */
  credit_entitlement_id: string;

  /**
   * Number of credits to grant when this product is purchased
   */
  credits_amount: string;

  /**
   * Auto top-up defaults. A new subscription copies them. Null turns auto top-up
   * off.
   */
  auto_top_up?: CreditEntitlementsAPI.AutoTopUpRequest | null;

  /**
   * Currency for credit-related pricing
   */
  currency?: MiscAPI.Currency | null;

  /**
   * Number of days after which credits expire
   */
  expires_after_days?: number | null;

  /**
   * When true, the unused subscription credits expire at the next renewal or plan
   * change, in the same step that grants the new credits. Do not set it with
   * `expires_after_days`. Only for a subscription product. With `trial_credits`,
   * `trial_credits_expire_after_trial` must be true. A subscription copies this
   * value when it starts. When the subscription ends, the unused credits of its last
   * allocation stay.
   */
  expires_at_renewal?: boolean | null;

  /**
   * Balance threshold percentage for low balance notifications (0-100)
   */
  low_balance_threshold_percent?: number | null;

  /**
   * Maximum number of rollover cycles allowed
   */
  max_rollover_count?: number | null;

  /**
   * Controls how overage is handled at billing cycle end.
   */
  overage_behavior?: CreditEntitlementsAPI.CbbOverageBehavior | null;

  /**
   * Whether overage usage is allowed beyond credit balance
   */
  overage_enabled?: boolean | null;

  /**
   * Maximum amount of overage allowed
   */
  overage_limit?: string | null;

  /**
   * Price per credit unit for purchasing additional credits
   */
  price_per_unit?: string | null;

  /**
   * Proration behavior for credit grants during plan changes
   */
  proration_behavior?: CbbProrationBehavior | null;

  /**
   * Whether unused credits can roll over to the next billing period
   */
  rollover_enabled?: boolean | null;

  /**
   * Percentage of unused credits that can roll over (0-100)
   */
  rollover_percentage?: number | null;

  /**
   * Number of timeframe units for rollover window
   */
  rollover_timeframe_count?: number | null;

  /**
   * Time interval for rollover window (day, week, month, year)
   */
  rollover_timeframe_interval?: SubscriptionsAPI.TimeInterval | null;

  /**
   * Credits granted during trial period
   */
  trial_credits?: string | null;

  /**
   * Whether trial credits expire when trial ends
   */
  trial_credits_expire_after_trial?: boolean | null;
}

/**
 * Request struct for attaching an entitlement to a product.
 *
 * Mirrors the `credit_entitlements` attach shape — every "attach something to a
 * product" array takes objects, not bare IDs. Uniform shape leaves room for
 * per-attachment settings later without another API break.
 */
export interface AttachProductEntitlement {
  /**
   * ID of the entitlement to attach to the product
   */
  entitlement_id: string;
}

export type CbbProrationBehavior = 'prorate' | 'no_prorate';

/**
 * Response struct for credit entitlement mapping
 */
export interface CreditEntitlementMappingResponse {
  /**
   * Unique ID of this mapping
   */
  id: string;

  /**
   * Auto top-up defaults of the credit entitlement.
   */
  auto_top_up: CreditEntitlementsAPI.AutoTopUpResponse;

  /**
   * ID of the credit entitlement
   */
  credit_entitlement_id: string;

  /**
   * Name of the credit entitlement
   */
  credit_entitlement_name: string;

  /**
   * Unit label for the credit entitlement
   */
  credit_entitlement_unit: string;

  /**
   * Number of credits granted
   */
  credits_amount: string;

  /**
   * Whether the unused subscription credits expire at the next renewal or plan
   * change
   */
  expires_at_renewal: boolean;

  /**
   * Controls how overage is handled at billing cycle end.
   */
  overage_behavior: CreditEntitlementsAPI.CbbOverageBehavior;

  /**
   * Whether overage is enabled
   */
  overage_enabled: boolean;

  /**
   * Proration behavior for credit grants during plan changes
   */
  proration_behavior: CbbProrationBehavior;

  /**
   * Whether rollover is enabled
   */
  rollover_enabled: boolean;

  /**
   * Whether trial credits expire after trial
   */
  trial_credits_expire_after_trial: boolean;

  /**
   * Currency
   */
  currency?: MiscAPI.Currency | null;

  /**
   * Days until credits expire
   */
  expires_after_days?: number | null;

  /**
   * Low balance threshold percentage
   */
  low_balance_threshold_percent?: number | null;

  /**
   * Maximum rollover cycles
   */
  max_rollover_count?: number | null;

  /**
   * Overage limit
   */
  overage_limit?: string | null;

  /**
   * Price per unit
   */
  price_per_unit?: string | null;

  /**
   * Rollover percentage
   */
  rollover_percentage?: number | null;

  /**
   * Rollover timeframe count
   */
  rollover_timeframe_count?: number | null;

  /**
   * Rollover timeframe interval
   */
  rollover_timeframe_interval?: SubscriptionsAPI.TimeInterval | null;

  /**
   * Trial credits
   */
  trial_credits?: string | null;
}

/**
 * Digital-product-delivery payload, present on grants for `digital_files`
 * entitlements. Each file carries a short-lived presigned download URL.
 */
export interface DigitalProductDelivery {
  /**
   * One entry per attached file.
   */
  files: Array<DigitalProductDeliveryFile>;

  /**
   * Optional external URL, passed through from the entitlement configuration.
   */
  external_url?: string | null;

  /**
   * Optional human-readable delivery instructions, passed through from the
   * entitlement configuration.
   */
  instructions?: string | null;
}

/**
 * One file in a digital-product delivery payload.
 */
export interface DigitalProductDeliveryFile {
  /**
   * Short-lived presigned URL for downloading the file.
   */
  download_url: string;

  /**
   * Seconds until `download_url` expires.
   */
  expires_in: number;

  /**
   * Identifier of the attached file.
   */
  file_id: string;

  /**
   * Original filename of the attached file.
   */
  filename: string;

  /**
   * Optional content-type declared at upload.
   */
  content_type?: string | null;

  /**
   * Optional size of the file in bytes.
   */
  file_size?: number | null;
}

export interface LicenseKeyDuration {
  count: number;

  /**
   * Unit of a duration count (e.g. license-key validity period).
   */
  interval: SubscriptionsAPI.TimeInterval;
}

/**
 * One-time price details.
 */
export type Price = Price.OneTimePrice | Price.RecurringPrice | Price.UsageBasedPrice;

export namespace Price {
  /**
   * One-time price details.
   */
  export interface OneTimePrice {
    /**
     * The currency in which the payment is made.
     */
    currency: MiscAPI.Currency;

    /**
     * The payment amount, in the smallest denomination of the currency (e.g., cents
     * for USD). For example, to charge $1.00, pass `100`.
     *
     * If [`pay_what_you_want`](Self::pay_what_you_want) is set to `true`, this field
     * represents the **minimum** amount the customer must pay.
     */
    price: number;

    type: 'one_time_price';

    /**
     * @deprecated Deprecated: use `discount_bps` instead.
     *
     * Discount applied to the price, represented as a percentage (0 to 100). A
     * response rounds this value to the nearest whole percent. Defaults to `0`.
     */
    discount?: number;

    /**
     * Discount applied to the price, in basis points. 100 basis points make one
     * percent, so `1250` is a discount of 12.5%.
     *
     * Use this field for a discount with a fraction of a percent. A request that sends
     * this field ignores `discount`. A value of `0` gives no discount.
     */
    discount_bps?: number | null;

    /**
     * Indicates whether the customer can pay any amount they choose. If set to `true`,
     * the [`price`](Self::price) field is the minimum amount.
     */
    pay_what_you_want?: boolean;

    /**
     * Opts this price in to purchasing power parity. The business must also enable
     * purchasing power parity. The discount percentage per country is always
     * business-wide. Defaults to `false`.
     */
    purchasing_power_parity?: boolean;

    /**
     * A suggested price for the user to pay. This value is only considered if
     * [`pay_what_you_want`](Self::pay_what_you_want) is `true`. Otherwise, it is
     * ignored.
     */
    suggested_price?: number | null;

    /**
     * Indicates if the price is tax inclusive.
     */
    tax_inclusive?: boolean | null;
  }

  /**
   * Recurring price details.
   */
  export interface RecurringPrice {
    /**
     * The currency in which the payment is made.
     */
    currency: MiscAPI.Currency;

    /**
     * Number of `payment_frequency_interval` units between two charges. This field
     * sets the billing cycle. For example, `1` with a `payment_frequency_interval` of
     * `month` charges the customer every month.
     */
    payment_frequency_count: number;

    /**
     * The time unit of the billing cycle (e.g., day, month, year). Use it with
     * `payment_frequency_count`.
     */
    payment_frequency_interval: SubscriptionsAPI.TimeInterval;

    /**
     * The payment amount. Represented in the lowest denomination of the currency
     * (e.g., cents for USD). For example, to charge $1.00, pass `100`.
     */
    price: number;

    /**
     * Number of `subscription_period_interval` units for the total duration of the
     * subscription. This field does not set the billing cycle. Use
     * `payment_frequency_count` for the billing cycle. When this period ends, the
     * subscription expires. Dodo Payments does not start a new billing cycle after the
     * subscription expires. Dodo Payments can still retry a failed payment for an
     * earlier billing cycle.
     *
     * For a subscription that renews until the customer cancels it, set this to `20`
     * with a `subscription_period_interval` of `year`. This is the recommended value
     * and also the maximum. The subscription expires after 20 years if the customer
     * does not cancel it before then.
     *
     * For example, a monthly plan uses a `payment_frequency_count` of `1`, a
     * `payment_frequency_interval` of `month`, and a subscription period of `20`
     * `year`. Do not set the subscription period to `1` `month` for a monthly plan:
     * the subscription then expires after one month.
     */
    subscription_period_count: number;

    /**
     * The time unit of the total subscription duration (e.g., day, month, year). Use
     * it with `subscription_period_count`. The recommended value is `year`, with a
     * `subscription_period_count` of `20`.
     */
    subscription_period_interval: SubscriptionsAPI.TimeInterval;

    type: 'recurring_price';

    /**
     * @deprecated Deprecated: use `discount_bps` instead.
     *
     * Discount applied to the price, represented as a percentage (0 to 100). A
     * response rounds this value to the nearest whole percent. Defaults to `0`.
     */
    discount?: number;

    /**
     * Discount applied to the price, in basis points. 100 basis points make one
     * percent, so `1250` is a discount of 12.5%.
     *
     * Use this field for a discount with a fraction of a percent. A request that sends
     * this field ignores `discount`. A value of `0` gives no discount.
     */
    discount_bps?: number | null;

    /**
     * Opts this price in to purchasing power parity. The business must also enable
     * purchasing power parity. The discount percentage per country is always
     * business-wide. Defaults to `false`.
     */
    purchasing_power_parity?: boolean;

    /**
     * Indicates if the price is tax inclusive
     */
    tax_inclusive?: boolean | null;

    /**
     * Amount charged today for a paid trial, in the price currency's minor units.
     * Requires `trial_period_days > 0`. Omit or null for a free trial (the default).
     */
    trial_amount?: number | null;

    /**
     * Whether discount codes reduce the trial charge. Defaults to false. Only
     * meaningful when a paid trial is configured.
     */
    trial_apply_discounts?: boolean | null;

    /**
     * Let a customer start a free trial with no card. Defaults to false.
     */
    trial_payment_method_optional?: boolean;

    /**
     * Number of days for the trial period. A value of `0` indicates no trial period.
     */
    trial_period_days?: number;

    /**
     * Let a customer start a subscription with no card, when the amount due today is
     * `0` (a native `0` price, or a 100% discount). Defaults to false.
     */
    zero_amount_payment_method_optional?: boolean;
  }

  /**
   * Usage Based price details.
   */
  export interface UsageBasedPrice {
    /**
     * The currency in which the payment is made.
     */
    currency: MiscAPI.Currency;

    /**
     * The fixed payment amount. Represented in the lowest denomination of the currency
     * (e.g., cents for USD). For example, to charge $1.00, pass `100`.
     */
    fixed_price: number;

    /**
     * Number of `payment_frequency_interval` units between two charges. This field
     * sets the billing cycle. For example, `1` with a `payment_frequency_interval` of
     * `month` charges the customer every month.
     */
    payment_frequency_count: number;

    /**
     * The time unit of the billing cycle (e.g., day, month, year). Use it with
     * `payment_frequency_count`.
     */
    payment_frequency_interval: SubscriptionsAPI.TimeInterval;

    /**
     * Number of `subscription_period_interval` units for the total duration of the
     * subscription. This field does not set the billing cycle. Use
     * `payment_frequency_count` for the billing cycle. When this period ends, the
     * subscription expires. Dodo Payments does not start a new billing cycle after the
     * subscription expires. Dodo Payments can still retry a failed payment for an
     * earlier billing cycle.
     *
     * For a subscription that renews until the customer cancels it, set this to `20`
     * with a `subscription_period_interval` of `year`. This is the recommended value
     * and also the maximum. The subscription expires after 20 years if the customer
     * does not cancel it before then.
     *
     * For example, a monthly plan uses a `payment_frequency_count` of `1`, a
     * `payment_frequency_interval` of `month`, and a subscription period of `20`
     * `year`. Do not set the subscription period to `1` `month` for a monthly plan:
     * the subscription then expires after one month.
     */
    subscription_period_count: number;

    /**
     * The time unit of the total subscription duration (e.g., day, month, year). Use
     * it with `subscription_period_count`. The recommended value is `year`, with a
     * `subscription_period_count` of `20`.
     */
    subscription_period_interval: SubscriptionsAPI.TimeInterval;

    type: 'usage_based_price';

    /**
     * @deprecated Deprecated: use `discount_bps` instead.
     *
     * Discount applied to the price, represented as a percentage (0 to 100). A
     * response rounds this value to the nearest whole percent. Defaults to `0`.
     */
    discount?: number;

    /**
     * Discount applied to the price, in basis points. 100 basis points make one
     * percent, so `1250` is a discount of 12.5%.
     *
     * Use this field for a discount with a fraction of a percent. A request that sends
     * this field ignores `discount`. A value of `0` gives no discount.
     */
    discount_bps?: number | null;

    meters?: Array<ProductsAPI.AddMeterToPrice> | null;

    /**
     * Opts this price in to purchasing power parity. The business must also enable
     * purchasing power parity. The discount percentage per country is always
     * business-wide. Applies to the fixed fee only, never to metered usage. Defaults
     * to `false`.
     */
    purchasing_power_parity?: boolean;

    /**
     * Indicates if the price is tax inclusive
     */
    tax_inclusive?: boolean | null;

    /**
     * When the unbilled usage of a subscription reaches this amount, Dodo Payments
     * charges the unbilled usage at once. Represented in the lowest denomination of
     * the currency. A new subscription copies this value. Null turns it off. In a
     * `PATCH`, no field keeps the current value.
     */
    usage_threshold_amount?: number | null;

    /**
     * The subscription status after a failed threshold payment. A new subscription
     * copies this value. Defaults to `continue`. In a `PATCH`, no field keeps the
     * current value.
     */
    usage_threshold_failure_action?: SubscriptionsAPI.UsageThresholdFailureAction | null;
  }
}

export interface Product {
  brand_id: string;

  /**
   * Unique identifier for the business to which the product belongs.
   */
  business_id: string;

  /**
   * Timestamp when the product was created.
   */
  created_at: string;

  /**
   * Attached credit entitlements with settings
   */
  credit_entitlements: Array<CreditEntitlementMappingResponse>;

  /**
   * Attached entitlements (integration-based access grants)
   */
  entitlements: Array<ProductEntitlementSummary>;

  /**
   * Indicates if the product is recurring (e.g., subscriptions).
   */
  is_recurring: boolean;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_enabled: boolean;

  /**
   * Additional custom data associated with the product
   */
  metadata: MiscAPI.Metadata;

  /**
   * Pricing information for the product.
   */
  price: Price;

  /**
   * Unique identifier for the product.
   */
  product_id: string;

  /**
   * Tax category associated with the product.
   */
  tax_category: MiscAPI.TaxCategory;

  /**
   * Timestamp when the product was last updated.
   */
  updated_at: string;

  /**
   * Available Addons for subscription products
   */
  addons?: Array<string> | null;

  /**
   * Description of the product, optional.
   */
  description?: string | null;

  /**
   * Digital-product-delivery payload, present on grants for `digital_files`
   * entitlements. Each file carries a short-lived presigned download URL.
   */
  digital_product_delivery?: DigitalProductDelivery | null;

  /**
   * URL of the product image, optional.
   */
  image?: string | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_activation_message?: string | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_activations_limit?: number | null;

  /**
   * Duration of the license key validity, if enabled.
   */
  license_key_duration?: LicenseKeyDuration | null;

  /**
   * Name of the product, optional.
   */
  name?: string | null;

  /**
   * Pricing mode for localized pricing. NULL means base-only (no localized rules
   * apply).
   */
  pricing_mode?: LocalizedPricesAPI.PricingMode | null;

  /**
   * The product collection ID this product belongs to, if any
   */
  product_collection_id?: string | null;

  /**
   * The note that the receipt email and the receipt PDF of a purchase show for this
   * product. `null` shows that the product has no note.
   */
  receipt_note?: string | null;
}

/**
 * Summary of an entitlement attached to a product.
 *
 * `integration_config` uses [`IntegrationConfigResponse`] (NOT the persisted
 * [`IntegrationConfig`]) so digital_files entitlements embed the resolved
 * `digital_files` object — matching what `GET /entitlements/{id}` returns. All
 * other variants pass through unchanged via `#[serde(untagged)]`.
 */
export interface ProductEntitlementSummary {
  id: string;

  /**
   * Integration-specific configuration on an entitlement read response.
   *
   * For `digital_files` entitlements the response includes presigned download URLs
   * for each attached file; other integrations match the shape supplied at creation.
   */
  integration_config: EntitlementsAPI.IntegrationConfigResponse;

  integration_type: EntitlementsAPI.EntitlementIntegrationType;

  name: string;

  description?: string | null;
}

export interface ProductListResponse {
  /**
   * Brand ID of the product. For the Primary Brand, this is the business ID.
   */
  brand_id: string;

  /**
   * Unique identifier for the business to which the product belongs.
   */
  business_id: string;

  /**
   * Timestamp when the product was created.
   */
  created_at: string;

  /**
   * Entitlements linked to this product
   */
  entitlements: Array<ProductEntitlementSummary>;

  /**
   * Indicates if the product is recurring (e.g., subscriptions).
   */
  is_recurring: boolean;

  /**
   * Additional custom data associated with the product
   */
  metadata: MiscAPI.Metadata;

  /**
   * Unique identifier for the product.
   */
  product_id: string;

  /**
   * Tax category associated with the product.
   */
  tax_category: MiscAPI.TaxCategory;

  /**
   * Timestamp when the product was last updated.
   */
  updated_at: string;

  /**
   * Currency of the price
   */
  currency?: MiscAPI.Currency | null;

  /**
   * Description of the product, optional.
   */
  description?: string | null;

  /**
   * URL of the product image, optional.
   */
  image?: string | null;

  /**
   * Name of the product, optional.
   */
  name?: string | null;

  /**
   * Price of the product, optional.
   *
   * The price is represented in the lowest denomination of the currency. For
   * example:
   *
   * - In USD, a price of `$12.34` would be represented as `1234` (cents).
   * - In JPY, a price of `¥1500` would be represented as `1500` (yen).
   * - In INR, a price of `₹1234.56` would be represented as `123456` (paise).
   *
   * This ensures precision and avoids floating-point rounding errors.
   */
  price?: number | null;

  /**
   * Details of the price
   */
  price_detail?: Price | null;

  /**
   * Pricing mode for localized pricing. NULL means base-only (no localized rules
   * apply).
   */
  pricing_mode?: LocalizedPricesAPI.PricingMode | null;

  /**
   * Indicates if the price is tax inclusive
   */
  tax_inclusive?: boolean | null;
}

export interface ProductUpdateFilesResponse {
  file_id: string;

  url: string;
}

export interface ProductListParams extends DefaultPageNumberPaginationParams {
  /**
   * List archived products
   */
  archived?: boolean;

  /**
   * filter by Brand id
   */
  brand_id?: string;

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
   * Filter products by pricing type:
   *
   * - `true`: Show only recurring pricing products (e.g. subscriptions)
   * - `false`: Show only one-time price products
   * - `null` or absent: Show both types of products
   */
  recurring?: boolean;
}

export interface ProductCreateParams {
  /**
   * Name of the product
   */
  name: string;

  /**
   * Price configuration for the product
   */
  price: Price;

  /**
   * Tax category applied to this product
   */
  tax_category: MiscAPI.TaxCategory;

  /**
   * Addons available for subscription product
   */
  addons?: Array<string> | null;

  /**
   * Brand id for the product, if not provided will default to primary brand
   */
  brand_id?: string | null;

  /**
   * Optional credit entitlements to attach (max 5)
   */
  credit_entitlements?: Array<AttachCreditEntitlement> | null;

  /**
   * Optional description of the product
   */
  description?: string | null;

  /**
   * Choose how you would like you digital product delivered
   *
   * deprecated: use entitlements instead
   */
  digital_product_delivery?: ProductCreateParams.DigitalProductDelivery | null;

  /**
   * Optional entitlements to attach to this product (max 50)
   */
  entitlements?: Array<AttachProductEntitlement> | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_activation_message?: string | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_activations_limit?: number | null;

  /**
   * Duration configuration for the license key. Set to null if you don't want the
   * license key to expire. For subscriptions, the lifetime of the license key is
   * tied to the subscription period
   *
   * deprecated: use entitlements instead. Ignored when a `license_key` entitlement
   * is attached via the `entitlements` field.
   */
  license_key_duration?: LicenseKeyDuration | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_enabled?: boolean | null;

  /**
   * Additional metadata for the product
   */
  metadata?: MiscAPI.Metadata;

  /**
   * Pricing mode for localized pricing. When set, rules from
   * /products/{id}/localized-prices apply at checkout. NULL means base-only
   * (existing behavior).
   */
  pricing_mode?: LocalizedPricesAPI.PricingMode | null;

  /**
   * The note that the receipt email and the receipt PDF of a purchase show for this
   * product, 1 to 1000 characters, not only white space.
   */
  receipt_note?: string | null;
}

export namespace ProductCreateParams {
  /**
   * Choose how you would like you digital product delivered
   *
   * deprecated: use entitlements instead
   */
  export interface DigitalProductDelivery {
    /**
     * External URL to digital product
     */
    external_url?: string | null;

    /**
     * Instructions to download and use the digital product
     */
    instructions?: string | null;
  }
}

export interface ProductRetrieveParams {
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

export interface ProductUpdateParams {
  /**
   * Available Addons for subscription products
   */
  addons?: Array<string> | null;

  brand_id?: string | null;

  /**
   * Credit entitlements to update (replaces all existing when present) Send empty
   * array to remove all, omit field to leave unchanged
   */
  credit_entitlements?: Array<AttachCreditEntitlement> | null;

  /**
   * Description of the product, optional and must be at most 1000 characters.
   */
  description?: string | null;

  /**
   * Choose how you would like you digital product delivered
   *
   * deprecated: use entitlements instead
   */
  digital_product_delivery?: ProductUpdateParams.DigitalProductDelivery | null;

  /**
   * Entitlements to attach (replaces all existing when present) Send empty array to
   * remove all, omit field to leave unchanged
   */
  entitlements?: Array<AttachProductEntitlement> | null;

  /**
   * Product image id after its uploaded to S3
   */
  image_id?: string | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_activation_message?: string | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_activations_limit?: number | null;

  /**
   * Duration of the license key if enabled.
   *
   * Only applicable if `license_key_enabled` is `true`. Represents the duration in
   * days for which the license key is valid.
   *
   * deprecated: use entitlements instead
   */
  license_key_duration?: LicenseKeyDuration | null;

  /**
   * @deprecated Use the dedicated entitlements API to configure license-key
   * delivery.
   */
  license_key_enabled?: boolean | null;

  /**
   * Additional metadata for the product
   */
  metadata?: MiscAPI.Metadata | null;

  /**
   * Name of the product, optional and must be at most 100 characters.
   */
  name?: string | null;

  /**
   * Price details of the product.
   */
  price?: Price | null;

  /**
   * Update the pricing mode. Omit to leave unchanged; set to null to clear (which
   * archives all active localized rules for this product). Changing to a different
   * non-null mode also archives any rules whose mode doesn't match the new mode.
   */
  pricing_mode?: LocalizedPricesAPI.PricingMode | null;

  /**
   * The note that the receipt email and the receipt PDF of a purchase show for this
   * product, 1 to 1000 characters, not only white space. Send `null` to remove the
   * note. Omit the field to keep the note.
   */
  receipt_note?: string | null;

  /**
   * Tax category of the product.
   */
  tax_category?: MiscAPI.TaxCategory | null;
}

export namespace ProductUpdateParams {
  /**
   * Choose how you would like you digital product delivered
   *
   * deprecated: use entitlements instead
   */
  export interface DigitalProductDelivery {
    /**
     * External URL to digital product
     */
    external_url?: string | null;

    /**
     * Uploaded files ids of digital product
     */
    files?: Array<string> | null;

    /**
     * Instructions to download and use the digital product
     */
    instructions?: string | null;
  }
}

export interface ProductUpdateFilesParams {
  file_name: string;
}

Products.Translations = Translations;
Products.Images = Images;
Products.ShortLinks = ShortLinks;
Products.LocalizedPrices = LocalizedPrices;

export declare namespace Products {
  export {
    type AddMeterToPrice as AddMeterToPrice,
    type AttachCreditEntitlement as AttachCreditEntitlement,
    type AttachProductEntitlement as AttachProductEntitlement,
    type CbbProrationBehavior as CbbProrationBehavior,
    type CreditEntitlementMappingResponse as CreditEntitlementMappingResponse,
    type DigitalProductDelivery as DigitalProductDelivery,
    type DigitalProductDeliveryFile as DigitalProductDeliveryFile,
    type LicenseKeyDuration as LicenseKeyDuration,
    type Price as Price,
    type Product as Product,
    type ProductEntitlementSummary as ProductEntitlementSummary,
    type ProductListResponse as ProductListResponse,
    type ProductUpdateFilesResponse as ProductUpdateFilesResponse,
    type ProductListResponsesDefaultPageNumberPagination as ProductListResponsesDefaultPageNumberPagination,
    type ProductListParams as ProductListParams,
    type ProductCreateParams as ProductCreateParams,
    type ProductRetrieveParams as ProductRetrieveParams,
    type ProductUpdateParams as ProductUpdateParams,
    type ProductUpdateFilesParams as ProductUpdateFilesParams,
  };

  export {
    Translations as Translations,
    type ProductTranslation as ProductTranslation,
    type ProductTranslationsListResponse as ProductTranslationsListResponse,
    type TranslationListParams as TranslationListParams,
    type TranslationUpdateParams as TranslationUpdateParams,
    type TranslationDeleteParams as TranslationDeleteParams,
  };

  export {
    Images as Images,
    type ImageUpdateResponse as ImageUpdateResponse,
    type ImageUpdateParams as ImageUpdateParams,
  };

  export {
    ShortLinks as ShortLinks,
    type ShortLinkCreateResponse as ShortLinkCreateResponse,
    type ShortLinkListResponse as ShortLinkListResponse,
    type ShortLinkListResponsesDefaultPageNumberPagination as ShortLinkListResponsesDefaultPageNumberPagination,
    type ShortLinkListParams as ShortLinkListParams,
    type ShortLinkCreateParams as ShortLinkCreateParams,
  };

  export {
    LocalizedPrices as LocalizedPrices,
    type ListLocalizedPricesResponse as ListLocalizedPricesResponse,
    type LocalizedPrice as LocalizedPrice,
    type PricingMode as PricingMode,
    type LocalizedPriceCreateParams as LocalizedPriceCreateParams,
    type LocalizedPriceRetrieveParams as LocalizedPriceRetrieveParams,
    type LocalizedPriceUpdateParams as LocalizedPriceUpdateParams,
    type LocalizedPriceArchiveParams as LocalizedPriceArchiveParams,
  };
}
