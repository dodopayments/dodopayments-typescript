// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Pagination from './core/pagination';
import {
  AbstractPage,
  type CursorPagePaginationParams,
  CursorPagePaginationResponse,
  type DefaultPageNumberPaginationParams,
  DefaultPageNumberPaginationResponse,
  type ItemsCursorPaginationParams,
  ItemsCursorPaginationResponse,
} from './core/pagination';
import * as Uploads from './core/uploads';
import * as WorkloadIdentity from './core/workload-identity';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import { AppInstallation, AppInstallationRetrieveSettingsResponse } from './resources/app-installation';
import {
  AuditEntriesItemsCursorPagination,
  AuditEntry,
  AuditLogListParams,
  AuditLogs,
} from './resources/audit-logs';
import {
  BalanceLedgerEntriesDefaultPageNumberPagination,
  BalanceLedgerEntry,
  BalanceRetrieveLedgerParams,
  Balances,
} from './resources/balances';
import {
  AppliedDiscount,
  CheckoutAddon,
  CheckoutSessionBillingAddress,
  CheckoutSessionCreateParams,
  CheckoutSessionCustomization,
  CheckoutSessionFlags,
  CheckoutSessionPreviewParams,
  CheckoutSessionPreviewResponse,
  CheckoutSessionRequest,
  CheckoutSessionResponse,
  CheckoutSessionStatus,
  CheckoutSessions,
  CustomField,
  DiscountCoverage,
  ProductItemReq,
  SubscriptionData,
  ThemeConfig,
  ThemeModeConfig,
} from './resources/checkout-sessions';
import {
  Discount,
  DiscountCreateParams,
  DiscountDetail,
  DiscountListParams,
  DiscountRetrieveReservationsResponse,
  DiscountType,
  DiscountUpdateParams,
  Discounts,
  DiscountsDefaultPageNumberPagination,
} from './resources/discounts';
import {
  LicenseKeyInstance,
  LicenseKeyInstanceListParams,
  LicenseKeyInstanceUpdateParams,
  LicenseKeyInstances,
  LicenseKeyInstancesDefaultPageNumberPagination,
} from './resources/license-key-instances';
import {
  LicenseKey,
  LicenseKeyCreateParams,
  LicenseKeyListParams,
  LicenseKeyStatus,
  LicenseKeyUpdateParams,
  LicenseKeys,
  LicenseKeysDefaultPageNumberPagination,
} from './resources/license-keys';
import {
  LicenseActivateParams,
  LicenseActivateResponse,
  LicenseDeactivateParams,
  LicenseValidateParams,
  LicenseValidateResponse,
  Licenses,
} from './resources/licenses';
import { CredentialKind, Me, MeCredential, MeResponse } from './resources/me';
import {
  CountryCode,
  Currency,
  FeeAmount,
  Locale,
  LocaleInfo,
  Metadata,
  Misc,
  MiscListLocalesResponse,
  MiscListSupportedCountriesResponse,
  TaxCategory,
  Translation,
  TranslationsListResponse,
} from './resources/misc';
import {
  Moderation,
  ModerationCategory,
  ModerationCategoryProvenance,
  ModerationCategoryScores,
  ModerationDecision,
  ModerationProvenance,
  ModerationRetrieveUsageResponse,
  ModerationScreenParams,
  ModerationScreenResponse,
} from './resources/moderation';
import {
  AcceptedPolicy,
  AttachExistingCustomer,
  BillingAddress,
  ChargeType,
  CreateNewCustomer,
  CustomFieldResponse,
  CustomerLimitedDetails,
  CustomerRequest,
  IntentStatus,
  ManualRetry,
  ManualRetryState,
  NewCustomer,
  OneTimeProductCartItem,
  Payment,
  PaymentCreateParams,
  PaymentCreateResponse,
  PaymentListParams,
  PaymentListResponse,
  PaymentListResponsesDefaultPageNumberPagination,
  PaymentMethodTypes,
  PaymentRefundStatus,
  PaymentRetrieveLineItemsParams,
  PaymentRetrieveLineItemsResponse,
  Payments,
  RefundListItem,
  SubscriptionServicePeriod,
  ThreeDSFlow,
  ThreeDSStatus,
} from './resources/payments';
import {
  Refund,
  RefundCreateParams,
  RefundListParams,
  RefundNetworkReferenceType,
  RefundStatus,
  Refunds,
} from './resources/refunds';
import { SecurityHistory, SecurityHistoryListParams } from './resources/security-history';
import {
  AddonCartResponseItem,
  AttachAddon,
  CancellationFeedback,
  CreditEntitlementCartResponse,
  FuturePayment,
  MeterCartResponseItem,
  MeterCreditEntitlementCartResponse,
  OnDemandSubscription,
  ScheduledPlanChange,
  Subscription,
  SubscriptionCancelledBy,
  SubscriptionChangePlanParams,
  SubscriptionChangePlanResponse,
  SubscriptionChargeParams,
  SubscriptionChargeResponse,
  SubscriptionCreateParams,
  SubscriptionCreateResponse,
  SubscriptionListParams,
  SubscriptionListResponse,
  SubscriptionListResponsesDefaultPageNumberPagination,
  SubscriptionPreviewChangePlanParams,
  SubscriptionPreviewChangePlanResponse,
  SubscriptionRetrieveCreditUsageResponse,
  SubscriptionRetrieveParams,
  SubscriptionRetrieveUsageHistoryParams,
  SubscriptionRetrieveUsageHistoryResponse,
  SubscriptionRetrieveUsageHistoryResponsesDefaultPageNumberPagination,
  SubscriptionStartTrialParams,
  SubscriptionStartTrialResponse,
  SubscriptionStatus,
  SubscriptionUpdateParams,
  SubscriptionUpdatePaymentMethodParams,
  SubscriptionUpdatePaymentMethodResponse,
  Subscriptions,
  TimeInterval,
  UpdateSubscriptionPlanReq,
  UsageThresholdFailureAction,
} from './resources/subscriptions';
import {
  UpsellDraftOffer,
  UpsellFunnel,
  UpsellFunnelCreateParams,
  UpsellFunnelDraft,
  UpsellFunnelListItem,
  UpsellFunnelListItemsDefaultPageNumberPagination,
  UpsellFunnelListParams,
  UpsellFunnelRetrieveProductOptionsParams,
  UpsellFunnelRetrieveReportParams,
  UpsellFunnelStatus,
  UpsellFunnelTrigger,
  UpsellFunnelUpdateDraftParams,
  UpsellFunnelUpdateParams,
  UpsellFunnelVersion,
  UpsellFunnels,
  UpsellLiveCollection,
  UpsellLiveProduct,
  UpsellOffer,
  UpsellOfferAddon,
  UpsellOfferCondition,
  UpsellOfferKind,
  UpsellProductOptions,
  UpsellReport,
  UpsellReportEdge,
  UpsellReportOffer,
  UpsellReportRevenue,
  UpsellTriggerScope,
  UpsellTriggerSummary,
  UpsellUpgradeProduct,
} from './resources/upsell-funnels';
import {
  UpsellJourney,
  UpsellJourneyStatus,
  UpsellJourneyStep,
  UpsellJourneys,
  UpsellPayMode,
  UpsellStepOutcome,
} from './resources/upsell-journeys';
import {
  Event,
  EventInput,
  EventsDefaultPageNumberPagination,
  UsageEventIngestParams,
  UsageEventIngestResponse,
  UsageEventListParams,
  UsageEvents,
} from './resources/usage-events';
import { WebhookEventType, WebhookEvents, WebhookPayload } from './resources/webhook-events';
import {
  AddonCreateParams,
  AddonListParams,
  AddonPriceTier,
  AddonPricingModel,
  AddonResponse,
  AddonResponsesDefaultPageNumberPagination,
  AddonRetrieveParams,
  AddonTrialBilling,
  AddonUpdateImagesResponse,
  AddonUpdateParams,
  Addons,
  PriceBreakdown,
} from './resources/addons/addons';
import { Blocklist } from './resources/blocklist/blocklist';
import {
  Brand,
  BrandArchiveParams,
  BrandArchiveResponse,
  BrandCreateParams,
  BrandListParams,
  BrandListResponse,
  BrandUpdateImagesResponse,
  BrandUpdateParams,
  Brands,
} from './resources/brands/brands';
import {
  AutoTopUpRequest,
  AutoTopUpResponse,
  CbbOverageBehavior,
  CreditEntitlement,
  CreditEntitlementCreateParams,
  CreditEntitlementListParams,
  CreditEntitlementRetrieveParams,
  CreditEntitlementUpdateParams,
  CreditEntitlements,
  CreditEntitlementsDefaultPageNumberPagination,
} from './resources/credit-entitlements/credit-entitlements';
import {
  Customer,
  CustomerCreateParams,
  CustomerDeletePaymentMethodParams,
  CustomerListCreditEntitlementsResponse,
  CustomerListEntitlementGrantsParams,
  CustomerListEntitlementsResponse,
  CustomerListParams,
  CustomerPortalSession,
  CustomerRetrievePaymentMethodsParams,
  CustomerRetrievePaymentMethodsResponse,
  CustomerUpdateParams,
  Customers,
  CustomersDefaultPageNumberPagination,
} from './resources/customers/customers';
import {
  Dispute,
  DisputeChallengeParams,
  DisputeListParams,
  DisputeListResponse,
  DisputeListResponsesDefaultPageNumberPagination,
  DisputeStage,
  DisputeStatus,
  Disputes,
  GetDispute,
} from './resources/disputes/disputes';
import {
  Entitlement,
  EntitlementCreateParams,
  EntitlementIntegrationType,
  EntitlementListParams,
  EntitlementRetrieveParams,
  EntitlementUpdateParams,
  Entitlements,
  EntitlementsDefaultPageNumberPagination,
  Feature,
  FeatureType,
  GitHubPermission,
  IntegrationConfig,
  IntegrationConfigResponse,
} from './resources/entitlements/entitlements';
import {
  CollectionMethod,
  DunningState,
  Invoice,
  InvoiceAddNoteParams,
  InvoiceCreateHostedLinkResponse,
  InvoiceCreateParams,
  InvoiceDeleteParams,
  InvoiceEvent,
  InvoiceFinalizeParams,
  InvoiceLine,
  InvoiceListEventsResponse,
  InvoiceListParams,
  InvoiceMarkUncollectableParams,
  InvoicePreviewExistingParams,
  InvoicePreviewParams,
  InvoiceRetryParams,
  InvoiceSendParams,
  InvoiceStatus,
  InvoiceUpdateDunningParams,
  InvoiceUpdateParams,
  InvoiceVoidParams,
  Invoices,
  InvoicesDefaultPageNumberPagination,
} from './resources/invoices/invoices';
import {
  Conjunction,
  FilterOperator,
  FilterType,
  Meter,
  MeterAggregation,
  MeterCreateParams,
  MeterFilter,
  MeterListParams,
  MeterRetrieveParams,
  MeterUpdateParams,
  Meters,
  MetersDefaultPageNumberPagination,
} from './resources/meters/meters';
import {
  PayoutListParams,
  PayoutListResponse,
  PayoutListResponsesDefaultPageNumberPagination,
  Payouts,
} from './resources/payouts/payouts';
import {
  ProductCollection,
  ProductCollectionCreateParams,
  ProductCollectionListParams,
  ProductCollectionListResponse,
  ProductCollectionListResponsesDefaultPageNumberPagination,
  ProductCollectionRetrieveParams,
  ProductCollectionUnarchiveResponse,
  ProductCollectionUpdateImagesParams,
  ProductCollectionUpdateImagesResponse,
  ProductCollectionUpdateParams,
  ProductCollections,
} from './resources/product-collections/product-collections';
import {
  AddMeterToPrice,
  AttachCreditEntitlement,
  AttachProductEntitlement,
  CbbProrationBehavior,
  CreditEntitlementMappingResponse,
  DigitalProductDelivery,
  DigitalProductDeliveryFile,
  LicenseKeyDuration,
  Price,
  Product,
  ProductCreateParams,
  ProductEntitlementSummary,
  ProductListParams,
  ProductListResponse,
  ProductListResponsesDefaultPageNumberPagination,
  ProductRetrieveParams,
  ProductUpdateFilesParams,
  ProductUpdateFilesResponse,
  ProductUpdateParams,
  Products,
} from './resources/products/products';
import {
  AbandonedCheckoutDetectedWebhookEvent,
  AbandonedCheckoutRecoveredWebhookEvent,
  CheckoutSessionBlockedWebhookEvent,
  CheckoutSessionCreatedWebhookEvent,
  CheckoutSessionExpiredWebhookEvent,
  CheckoutSessionUpdatedWebhookEvent,
  CreditAddedWebhookEvent,
  CreditAutoTopUpFailedWebhookEvent,
  CreditAutoTopUpSucceededWebhookEvent,
  CreditBalanceLowWebhookEvent,
  CreditDeductedWebhookEvent,
  CreditExpiredWebhookEvent,
  CreditManualAdjustmentWebhookEvent,
  CreditOverageChargedWebhookEvent,
  CreditOverageResetWebhookEvent,
  CreditRolledOverWebhookEvent,
  CreditRolloverForfeitedWebhookEvent,
  CustomerCreatedWebhookEvent,
  CustomerUpdatedWebhookEvent,
  DiscountCreatedWebhookEvent,
  DiscountDeletedWebhookEvent,
  DiscountUpdatedWebhookEvent,
  DisputeAcceptedWebhookEvent,
  DisputeCancelledWebhookEvent,
  DisputeChallengedWebhookEvent,
  DisputeExpiredWebhookEvent,
  DisputeLostWebhookEvent,
  DisputeOpenedWebhookEvent,
  DisputeWonWebhookEvent,
  DunningRecoveredWebhookEvent,
  DunningStartedWebhookEvent,
  EntitlementGrantCreatedWebhookEvent,
  EntitlementGrantDeliveredWebhookEvent,
  EntitlementGrantFailedWebhookEvent,
  EntitlementGrantRevokedWebhookEvent,
  InvoiceFinalizedWebhookEvent,
  InvoiceMarkedUncollectableWebhookEvent,
  InvoicePaidWebhookEvent,
  InvoicePastDueWebhookEvent,
  InvoicePaymentFailedWebhookEvent,
  InvoiceReopenedWebhookEvent,
  InvoiceSentWebhookEvent,
  InvoiceVoidedWebhookEvent,
  LicenseKeyCreatedWebhookEvent,
  PaymentCancelledWebhookEvent,
  PaymentFailedWebhookEvent,
  PaymentProcessingWebhookEvent,
  PaymentSucceededWebhookEvent,
  PayoutCreatedWebhookEvent,
  PayoutFailedWebhookEvent,
  PayoutInProgressWebhookEvent,
  PayoutOnHoldWebhookEvent,
  PayoutSuccessWebhookEvent,
  ProductCreatedWebhookEvent,
  ProductUpdatedWebhookEvent,
  RefundFailedWebhookEvent,
  RefundSucceededWebhookEvent,
  SubscriptionActiveWebhookEvent,
  SubscriptionCancelledWebhookEvent,
  SubscriptionExpiredWebhookEvent,
  SubscriptionFailedWebhookEvent,
  SubscriptionOnHoldWebhookEvent,
  SubscriptionPastDueWebhookEvent,
  SubscriptionPausedWebhookEvent,
  SubscriptionPaymentMethodInactiveWebhookEvent,
  SubscriptionPlanChangedWebhookEvent,
  SubscriptionReactivatedWebhookEvent,
  SubscriptionRenewedWebhookEvent,
  SubscriptionUnpausedWebhookEvent,
  SubscriptionUpcomingResumeWebhookEvent,
  SubscriptionUpdatePaymentMethodWebhookEvent,
  SubscriptionUpdatedWebhookEvent,
  UnsafeUnwrapWebhookEvent,
  UnwrapWebhookEvent,
  WebhookCreateParams,
  WebhookDetails,
  WebhookDetailsCursorPagePagination,
  WebhookListParams,
  WebhookRetrieveSecretResponse,
  WebhookUpdateParams,
  Webhooks,
} from './resources/webhooks/webhooks';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

const environments = {
  live_mode: 'https://live.dodopayments.com',
  test_mode: 'https://test.dodopayments.com',
};
type Environment = keyof typeof environments;

export interface ClientOptions {
  /**
   * Bearer Token for API authentication
   */
  bearerToken?: string | undefined;

  /**
   * Defaults to process.env['DODO_PAYMENTS_WEBHOOK_KEY'].
   */
  webhookKey?: string | null | undefined;

  /**
   * Specifies the environment to use for the API.
   *
   * Each environment maps to a different base URL:
   * - `live_mode` corresponds to `https://live.dodopayments.com`
   * - `test_mode` corresponds to `https://test.dodopayments.com`
   */
  environment?: Environment | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['DODO_PAYMENTS_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['DODO_PAYMENTS_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;

  /**
   * Authenticate with workload identity federation instead of a bearer token.
   * The client exchanges a token from your identity provider for a short-lived access token.
   *
   * If you give neither `bearerToken` nor this option, and process.env['DODO_PAYMENTS_API_KEY'] is not set,
   * the client uses workload identity when process.env['DODO_PAYMENTS_IDENTITY_PROVIDER_ID'] is set.
   */
  workloadIdentity?: WorkloadIdentity.WorkloadIdentityOptions | undefined;
}

/**
 * API Client for interfacing with the Dodo Payments API.
 */
export class DodoPayments {
  bearerToken: string | undefined;
  webhookKey: string | null;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;
  #workloadIdentity: WorkloadIdentity.TokenManager | undefined;
  #workloadIdentityRetried = new WeakSet<FinalRequestOptions>();

  /**
   * API Client for interfacing with the Dodo Payments API.
   *
   * @param {string | undefined} [opts.bearerToken=process.env['DODO_PAYMENTS_API_KEY'] ?? undefined]
   * @param {string | null | undefined} [opts.webhookKey=process.env['DODO_PAYMENTS_WEBHOOK_KEY'] ?? null]
   * @param {Environment} [opts.environment=live_mode] - Specifies the environment URL to use for the API.
   * @param {string} [opts.baseURL=process.env['DODO_PAYMENTS_BASE_URL'] ?? https://live.dodopayments.com] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = readEnv('DODO_PAYMENTS_BASE_URL'),
    workloadIdentity,
    bearerToken = workloadIdentity ? undefined : readEnv('DODO_PAYMENTS_API_KEY'),
    webhookKey = readEnv('DODO_PAYMENTS_WEBHOOK_KEY') ?? null,
    ...opts
  }: ClientOptions = {}) {
    const resolvedWorkloadIdentity = WorkloadIdentity.resolveOptions(bearerToken, workloadIdentity);
    if (bearerToken === undefined && !resolvedWorkloadIdentity) {
      throw new Errors.DodoPaymentsError(
        "The DODO_PAYMENTS_API_KEY environment variable is missing or empty; either provide it, or instantiate the DodoPayments client with an bearerToken option, like new DodoPayments({ bearerToken: 'My Bearer Token' }).",
      );
    }

    const options: ClientOptions = {
      bearerToken,
      webhookKey,
      ...opts,
      workloadIdentity: resolvedWorkloadIdentity,
      baseURL,
      environment: opts.environment ?? 'live_mode',
    };

    if (baseURL && opts.environment) {
      throw new Errors.DodoPaymentsError(
        'Ambiguous URL; The `baseURL` option (or DODO_PAYMENTS_BASE_URL env var) and the `environment` option are given. If you want to use the environment you must pass baseURL: null',
      );
    }

    this.baseURL = options.baseURL || environments[options.environment || 'live_mode'];
    this.timeout = options.timeout ?? DodoPayments.DEFAULT_TIMEOUT; /* 1 minute */
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('DODO_PAYMENTS_LOG'), "process.env['DODO_PAYMENTS_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('DODO_PAYMENTS_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;
    this.idempotencyHeader = 'X-Idempotency-Key';

    this.bearerToken = bearerToken;
    this.#workloadIdentity =
      resolvedWorkloadIdentity && new WorkloadIdentity.TokenManager(this, resolvedWorkloadIdentity);
    this.webhookKey = webhookKey;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      environment: options.environment ? options.environment : undefined,
      baseURL: options.environment ? undefined : this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      bearerToken: this.bearerToken,
      webhookKey: this.webhookKey,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== environments[this._options.environment || 'live_mode'];
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    if (this.#workloadIdentity) {
      return buildHeaders([{ Authorization: `Bearer ${await this.#workloadIdentity.getToken()}` }]);
    }
    return buildHeaders([{ Authorization: `Bearer ${this.bearerToken}` }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${response.ok ? 'succeeded' : 'failed'} with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      if (response.status === 401 && this.#workloadIdentity && !this.#workloadIdentityRetried.has(options)) {
        // The access token can be revoked or expired: get a new one and retry the request once.
        this.#workloadIdentityRetried.add(options);
        await Shims.CancelReadableStream(response.body);
        this.#workloadIdentity.invalidate(req.headers.get('authorization'));
        loggerFor(this).info(`${responseInfo} - retrying with a new workload identity access token`);
        return this.makeRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }

      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  getAPIList<Item, PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>>(
    path: string,
    Page: new (...args: any[]) => PageClass,
    opts?: PromiseOrValue<RequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    return this.requestAPIList(
      Page,
      opts && 'then' in opts ?
        opts.then((opts) => ({ method: 'get', path, ...opts }))
      : { method: 'get', path, ...opts },
    );
  }

  requestAPIList<
    Item = unknown,
    PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>,
  >(
    Page: new (...args: ConstructorParameters<typeof Pagination.AbstractPage>) => PageClass,
    options: PromiseOrValue<FinalRequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    const request = this.makeRequest(options, null, undefined);
    return new Pagination.PagePromise<PageClass, Item>(this as any as DodoPayments, request, Page);
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options: { body, headers: rawHeaders } }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    if (!body) {
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static DodoPayments = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  /**
   * Subject token helpers for the `workloadIdentity` client option.
   */
  static workloadIdentity = WorkloadIdentity.helpers;

  /**
   * Workload identity operations: `revoke()` revokes the cached access token and clears the cache.
   */
  workloadIdentity: WorkloadIdentity.WorkloadIdentityResource = {
    revoke: async () => {
      await this.#workloadIdentity?.revoke();
    },
  };

  static DodoPaymentsError = Errors.DodoPaymentsError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  checkoutSessions: API.CheckoutSessions = new API.CheckoutSessions(this);
  payments: API.Payments = new API.Payments(this);
  subscriptions: API.Subscriptions = new API.Subscriptions(this);
  invoices: API.Invoices = new API.Invoices(this);
  licenses: API.Licenses = new API.Licenses(this);
  licenseKeys: API.LicenseKeys = new API.LicenseKeys(this);
  licenseKeyInstances: API.LicenseKeyInstances = new API.LicenseKeyInstances(this);
  customers: API.Customers = new API.Customers(this);
  blocklist: API.Blocklist = new API.Blocklist(this);
  refunds: API.Refunds = new API.Refunds(this);
  disputes: API.Disputes = new API.Disputes(this);
  payouts: API.Payouts = new API.Payouts(this);
  products: API.Products = new API.Products(this);
  misc: API.Misc = new API.Misc(this);
  discounts: API.Discounts = new API.Discounts(this);
  upsellFunnels: API.UpsellFunnels = new API.UpsellFunnels(this);
  upsellJourneys: API.UpsellJourneys = new API.UpsellJourneys(this);
  addons: API.Addons = new API.Addons(this);
  brands: API.Brands = new API.Brands(this);
  webhooks: API.Webhooks = new API.Webhooks(this);
  webhookEvents: API.WebhookEvents = new API.WebhookEvents(this);
  usageEvents: API.UsageEvents = new API.UsageEvents(this);
  meters: API.Meters = new API.Meters(this);
  balances: API.Balances = new API.Balances(this);
  creditEntitlements: API.CreditEntitlements = new API.CreditEntitlements(this);
  entitlements: API.Entitlements = new API.Entitlements(this);
  productCollections: API.ProductCollections = new API.ProductCollections(this);
  moderation: API.Moderation = new API.Moderation(this);
  appInstallation: API.AppInstallation = new API.AppInstallation(this);
  auditLogs: API.AuditLogs = new API.AuditLogs(this);
  securityHistory: API.SecurityHistory = new API.SecurityHistory(this);
  me: API.Me = new API.Me(this);
}

DodoPayments.CheckoutSessions = CheckoutSessions;
DodoPayments.Payments = Payments;
DodoPayments.Subscriptions = Subscriptions;
DodoPayments.Invoices = Invoices;
DodoPayments.Licenses = Licenses;
DodoPayments.LicenseKeys = LicenseKeys;
DodoPayments.LicenseKeyInstances = LicenseKeyInstances;
DodoPayments.Customers = Customers;
DodoPayments.Blocklist = Blocklist;
DodoPayments.Refunds = Refunds;
DodoPayments.Disputes = Disputes;
DodoPayments.Payouts = Payouts;
DodoPayments.Products = Products;
DodoPayments.Misc = Misc;
DodoPayments.Discounts = Discounts;
DodoPayments.UpsellFunnels = UpsellFunnels;
DodoPayments.UpsellJourneys = UpsellJourneys;
DodoPayments.Addons = Addons;
DodoPayments.Brands = Brands;
DodoPayments.Webhooks = Webhooks;
DodoPayments.WebhookEvents = WebhookEvents;
DodoPayments.UsageEvents = UsageEvents;
DodoPayments.Meters = Meters;
DodoPayments.Balances = Balances;
DodoPayments.CreditEntitlements = CreditEntitlements;
DodoPayments.Entitlements = Entitlements;
DodoPayments.ProductCollections = ProductCollections;
DodoPayments.Moderation = Moderation;
DodoPayments.AppInstallation = AppInstallation;
DodoPayments.AuditLogs = AuditLogs;
DodoPayments.SecurityHistory = SecurityHistory;
DodoPayments.Me = Me;

export declare namespace DodoPayments {
  export type RequestOptions = Opts.RequestOptions;

  export import DefaultPageNumberPagination = Pagination.DefaultPageNumberPagination;
  export {
    type DefaultPageNumberPaginationParams as DefaultPageNumberPaginationParams,
    type DefaultPageNumberPaginationResponse as DefaultPageNumberPaginationResponse,
  };

  export import CursorPagePagination = Pagination.CursorPagePagination;
  export {
    type CursorPagePaginationParams as CursorPagePaginationParams,
    type CursorPagePaginationResponse as CursorPagePaginationResponse,
  };

  export import ItemsCursorPagination = Pagination.ItemsCursorPagination;
  export {
    type ItemsCursorPaginationParams as ItemsCursorPaginationParams,
    type ItemsCursorPaginationResponse as ItemsCursorPaginationResponse,
  };

  export {
    CheckoutSessions as CheckoutSessions,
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

  export {
    Payments as Payments,
    type AcceptedPolicy as AcceptedPolicy,
    type AttachExistingCustomer as AttachExistingCustomer,
    type BillingAddress as BillingAddress,
    type ChargeType as ChargeType,
    type CreateNewCustomer as CreateNewCustomer,
    type CustomFieldResponse as CustomFieldResponse,
    type CustomerLimitedDetails as CustomerLimitedDetails,
    type CustomerRequest as CustomerRequest,
    type IntentStatus as IntentStatus,
    type ManualRetry as ManualRetry,
    type ManualRetryState as ManualRetryState,
    type NewCustomer as NewCustomer,
    type OneTimeProductCartItem as OneTimeProductCartItem,
    type Payment as Payment,
    type PaymentMethodTypes as PaymentMethodTypes,
    type PaymentRefundStatus as PaymentRefundStatus,
    type RefundListItem as RefundListItem,
    type SubscriptionServicePeriod as SubscriptionServicePeriod,
    type ThreeDSFlow as ThreeDSFlow,
    type ThreeDSStatus as ThreeDSStatus,
    type PaymentCreateResponse as PaymentCreateResponse,
    type PaymentListResponse as PaymentListResponse,
    type PaymentRetrieveLineItemsResponse as PaymentRetrieveLineItemsResponse,
    type PaymentListResponsesDefaultPageNumberPagination as PaymentListResponsesDefaultPageNumberPagination,
    type PaymentListParams as PaymentListParams,
    type PaymentCreateParams as PaymentCreateParams,
    type PaymentRetrieveLineItemsParams as PaymentRetrieveLineItemsParams,
  };

  export {
    Subscriptions as Subscriptions,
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

  export {
    Invoices as Invoices,
    type CollectionMethod as CollectionMethod,
    type DunningState as DunningState,
    type Invoice as Invoice,
    type InvoiceEvent as InvoiceEvent,
    type InvoiceLine as InvoiceLine,
    type InvoiceStatus as InvoiceStatus,
    type InvoiceCreateHostedLinkResponse as InvoiceCreateHostedLinkResponse,
    type InvoiceListEventsResponse as InvoiceListEventsResponse,
    type InvoicesDefaultPageNumberPagination as InvoicesDefaultPageNumberPagination,
    type InvoiceListParams as InvoiceListParams,
    type InvoiceCreateParams as InvoiceCreateParams,
    type InvoiceUpdateParams as InvoiceUpdateParams,
    type InvoiceDeleteParams as InvoiceDeleteParams,
    type InvoicePreviewParams as InvoicePreviewParams,
    type InvoicePreviewExistingParams as InvoicePreviewExistingParams,
    type InvoiceFinalizeParams as InvoiceFinalizeParams,
    type InvoiceSendParams as InvoiceSendParams,
    type InvoiceVoidParams as InvoiceVoidParams,
    type InvoiceRetryParams as InvoiceRetryParams,
    type InvoiceMarkUncollectableParams as InvoiceMarkUncollectableParams,
    type InvoiceAddNoteParams as InvoiceAddNoteParams,
    type InvoiceUpdateDunningParams as InvoiceUpdateDunningParams,
  };

  export {
    Licenses as Licenses,
    type LicenseActivateResponse as LicenseActivateResponse,
    type LicenseValidateResponse as LicenseValidateResponse,
    type LicenseActivateParams as LicenseActivateParams,
    type LicenseDeactivateParams as LicenseDeactivateParams,
    type LicenseValidateParams as LicenseValidateParams,
  };

  export {
    LicenseKeys as LicenseKeys,
    type LicenseKey as LicenseKey,
    type LicenseKeyStatus as LicenseKeyStatus,
    type LicenseKeysDefaultPageNumberPagination as LicenseKeysDefaultPageNumberPagination,
    type LicenseKeyListParams as LicenseKeyListParams,
    type LicenseKeyUpdateParams as LicenseKeyUpdateParams,
    type LicenseKeyCreateParams as LicenseKeyCreateParams,
  };

  export {
    LicenseKeyInstances as LicenseKeyInstances,
    type LicenseKeyInstance as LicenseKeyInstance,
    type LicenseKeyInstancesDefaultPageNumberPagination as LicenseKeyInstancesDefaultPageNumberPagination,
    type LicenseKeyInstanceListParams as LicenseKeyInstanceListParams,
    type LicenseKeyInstanceUpdateParams as LicenseKeyInstanceUpdateParams,
  };

  export {
    Customers as Customers,
    type Customer as Customer,
    type CustomerPortalSession as CustomerPortalSession,
    type CustomerListCreditEntitlementsResponse as CustomerListCreditEntitlementsResponse,
    type CustomerListEntitlementsResponse as CustomerListEntitlementsResponse,
    type CustomerRetrievePaymentMethodsResponse as CustomerRetrievePaymentMethodsResponse,
    type CustomersDefaultPageNumberPagination as CustomersDefaultPageNumberPagination,
    type CustomerListParams as CustomerListParams,
    type CustomerCreateParams as CustomerCreateParams,
    type CustomerUpdateParams as CustomerUpdateParams,
    type CustomerRetrievePaymentMethodsParams as CustomerRetrievePaymentMethodsParams,
    type CustomerDeletePaymentMethodParams as CustomerDeletePaymentMethodParams,
    type CustomerListEntitlementGrantsParams as CustomerListEntitlementGrantsParams,
  };

  export { Blocklist as Blocklist };

  export {
    Refunds as Refunds,
    type Refund as Refund,
    type RefundNetworkReferenceType as RefundNetworkReferenceType,
    type RefundStatus as RefundStatus,
    type RefundListParams as RefundListParams,
    type RefundCreateParams as RefundCreateParams,
  };

  export {
    Disputes as Disputes,
    type Dispute as Dispute,
    type DisputeStage as DisputeStage,
    type DisputeStatus as DisputeStatus,
    type GetDispute as GetDispute,
    type DisputeListResponse as DisputeListResponse,
    type DisputeListResponsesDefaultPageNumberPagination as DisputeListResponsesDefaultPageNumberPagination,
    type DisputeListParams as DisputeListParams,
    type DisputeChallengeParams as DisputeChallengeParams,
  };

  export {
    Payouts as Payouts,
    type PayoutListResponse as PayoutListResponse,
    type PayoutListResponsesDefaultPageNumberPagination as PayoutListResponsesDefaultPageNumberPagination,
    type PayoutListParams as PayoutListParams,
  };

  export {
    Products as Products,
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
    Misc as Misc,
    type CountryCode as CountryCode,
    type Currency as Currency,
    type FeeAmount as FeeAmount,
    type Locale as Locale,
    type LocaleInfo as LocaleInfo,
    type Metadata as Metadata,
    type TaxCategory as TaxCategory,
    type Translation as Translation,
    type TranslationsListResponse as TranslationsListResponse,
    type MiscListLocalesResponse as MiscListLocalesResponse,
    type MiscListSupportedCountriesResponse as MiscListSupportedCountriesResponse,
  };

  export {
    Discounts as Discounts,
    type Discount as Discount,
    type DiscountDetail as DiscountDetail,
    type DiscountType as DiscountType,
    type DiscountRetrieveReservationsResponse as DiscountRetrieveReservationsResponse,
    type DiscountsDefaultPageNumberPagination as DiscountsDefaultPageNumberPagination,
    type DiscountListParams as DiscountListParams,
    type DiscountCreateParams as DiscountCreateParams,
    type DiscountUpdateParams as DiscountUpdateParams,
  };

  export {
    UpsellFunnels as UpsellFunnels,
    type UpsellDraftOffer as UpsellDraftOffer,
    type UpsellFunnel as UpsellFunnel,
    type UpsellFunnelDraft as UpsellFunnelDraft,
    type UpsellFunnelListItem as UpsellFunnelListItem,
    type UpsellFunnelStatus as UpsellFunnelStatus,
    type UpsellFunnelTrigger as UpsellFunnelTrigger,
    type UpsellFunnelVersion as UpsellFunnelVersion,
    type UpsellLiveCollection as UpsellLiveCollection,
    type UpsellLiveProduct as UpsellLiveProduct,
    type UpsellOffer as UpsellOffer,
    type UpsellOfferAddon as UpsellOfferAddon,
    type UpsellOfferCondition as UpsellOfferCondition,
    type UpsellOfferKind as UpsellOfferKind,
    type UpsellProductOptions as UpsellProductOptions,
    type UpsellReport as UpsellReport,
    type UpsellReportEdge as UpsellReportEdge,
    type UpsellReportOffer as UpsellReportOffer,
    type UpsellReportRevenue as UpsellReportRevenue,
    type UpsellTriggerScope as UpsellTriggerScope,
    type UpsellTriggerSummary as UpsellTriggerSummary,
    type UpsellUpgradeProduct as UpsellUpgradeProduct,
    type UpsellFunnelListItemsDefaultPageNumberPagination as UpsellFunnelListItemsDefaultPageNumberPagination,
    type UpsellFunnelListParams as UpsellFunnelListParams,
    type UpsellFunnelCreateParams as UpsellFunnelCreateParams,
    type UpsellFunnelUpdateParams as UpsellFunnelUpdateParams,
    type UpsellFunnelUpdateDraftParams as UpsellFunnelUpdateDraftParams,
    type UpsellFunnelRetrieveReportParams as UpsellFunnelRetrieveReportParams,
    type UpsellFunnelRetrieveProductOptionsParams as UpsellFunnelRetrieveProductOptionsParams,
  };

  export {
    UpsellJourneys as UpsellJourneys,
    type UpsellJourney as UpsellJourney,
    type UpsellJourneyStatus as UpsellJourneyStatus,
    type UpsellJourneyStep as UpsellJourneyStep,
    type UpsellPayMode as UpsellPayMode,
    type UpsellStepOutcome as UpsellStepOutcome,
  };

  export {
    Addons as Addons,
    type AddonPriceTier as AddonPriceTier,
    type AddonPricingModel as AddonPricingModel,
    type AddonResponse as AddonResponse,
    type AddonTrialBilling as AddonTrialBilling,
    type PriceBreakdown as PriceBreakdown,
    type AddonUpdateImagesResponse as AddonUpdateImagesResponse,
    type AddonResponsesDefaultPageNumberPagination as AddonResponsesDefaultPageNumberPagination,
    type AddonListParams as AddonListParams,
    type AddonCreateParams as AddonCreateParams,
    type AddonRetrieveParams as AddonRetrieveParams,
    type AddonUpdateParams as AddonUpdateParams,
  };

  export {
    Brands as Brands,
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
    Webhooks as Webhooks,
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
    WebhookEvents as WebhookEvents,
    type WebhookEventType as WebhookEventType,
    type WebhookPayload as WebhookPayload,
  };

  export {
    UsageEvents as UsageEvents,
    type Event as Event,
    type EventInput as EventInput,
    type UsageEventIngestResponse as UsageEventIngestResponse,
    type EventsDefaultPageNumberPagination as EventsDefaultPageNumberPagination,
    type UsageEventIngestParams as UsageEventIngestParams,
    type UsageEventListParams as UsageEventListParams,
  };

  export {
    Meters as Meters,
    type Conjunction as Conjunction,
    type FilterOperator as FilterOperator,
    type FilterType as FilterType,
    type Meter as Meter,
    type MeterAggregation as MeterAggregation,
    type MeterFilter as MeterFilter,
    type MetersDefaultPageNumberPagination as MetersDefaultPageNumberPagination,
    type MeterListParams as MeterListParams,
    type MeterCreateParams as MeterCreateParams,
    type MeterRetrieveParams as MeterRetrieveParams,
    type MeterUpdateParams as MeterUpdateParams,
  };

  export {
    Balances as Balances,
    type BalanceLedgerEntry as BalanceLedgerEntry,
    type BalanceLedgerEntriesDefaultPageNumberPagination as BalanceLedgerEntriesDefaultPageNumberPagination,
    type BalanceRetrieveLedgerParams as BalanceRetrieveLedgerParams,
  };

  export {
    CreditEntitlements as CreditEntitlements,
    type AutoTopUpRequest as AutoTopUpRequest,
    type AutoTopUpResponse as AutoTopUpResponse,
    type CbbOverageBehavior as CbbOverageBehavior,
    type CreditEntitlement as CreditEntitlement,
    type CreditEntitlementsDefaultPageNumberPagination as CreditEntitlementsDefaultPageNumberPagination,
    type CreditEntitlementListParams as CreditEntitlementListParams,
    type CreditEntitlementCreateParams as CreditEntitlementCreateParams,
    type CreditEntitlementRetrieveParams as CreditEntitlementRetrieveParams,
    type CreditEntitlementUpdateParams as CreditEntitlementUpdateParams,
  };

  export {
    Entitlements as Entitlements,
    type Entitlement as Entitlement,
    type EntitlementIntegrationType as EntitlementIntegrationType,
    type Feature as Feature,
    type FeatureType as FeatureType,
    type GitHubPermission as GitHubPermission,
    type IntegrationConfig as IntegrationConfig,
    type IntegrationConfigResponse as IntegrationConfigResponse,
    type EntitlementsDefaultPageNumberPagination as EntitlementsDefaultPageNumberPagination,
    type EntitlementListParams as EntitlementListParams,
    type EntitlementCreateParams as EntitlementCreateParams,
    type EntitlementRetrieveParams as EntitlementRetrieveParams,
    type EntitlementUpdateParams as EntitlementUpdateParams,
  };

  export {
    ProductCollections as ProductCollections,
    type ProductCollection as ProductCollection,
    type ProductCollectionListResponse as ProductCollectionListResponse,
    type ProductCollectionUnarchiveResponse as ProductCollectionUnarchiveResponse,
    type ProductCollectionUpdateImagesResponse as ProductCollectionUpdateImagesResponse,
    type ProductCollectionListResponsesDefaultPageNumberPagination as ProductCollectionListResponsesDefaultPageNumberPagination,
    type ProductCollectionListParams as ProductCollectionListParams,
    type ProductCollectionCreateParams as ProductCollectionCreateParams,
    type ProductCollectionRetrieveParams as ProductCollectionRetrieveParams,
    type ProductCollectionUpdateParams as ProductCollectionUpdateParams,
    type ProductCollectionUpdateImagesParams as ProductCollectionUpdateImagesParams,
  };

  export {
    Moderation as Moderation,
    type ModerationCategory as ModerationCategory,
    type ModerationCategoryProvenance as ModerationCategoryProvenance,
    type ModerationCategoryScores as ModerationCategoryScores,
    type ModerationDecision as ModerationDecision,
    type ModerationProvenance as ModerationProvenance,
    type ModerationRetrieveUsageResponse as ModerationRetrieveUsageResponse,
    type ModerationScreenResponse as ModerationScreenResponse,
    type ModerationScreenParams as ModerationScreenParams,
  };

  export {
    AppInstallation as AppInstallation,
    type AppInstallationRetrieveSettingsResponse as AppInstallationRetrieveSettingsResponse,
  };

  export {
    AuditLogs as AuditLogs,
    type AuditEntry as AuditEntry,
    type AuditEntriesItemsCursorPagination as AuditEntriesItemsCursorPagination,
    type AuditLogListParams as AuditLogListParams,
  };

  export { SecurityHistory as SecurityHistory, type SecurityHistoryListParams as SecurityHistoryListParams };

  export {
    Me as Me,
    type CredentialKind as CredentialKind,
    type MeCredential as MeCredential,
    type MeResponse as MeResponse,
  };
}
