// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as MiscAPI from './misc';
import { APIPromise } from '../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class UpsellFunnels extends APIResource {
  /**
   * Lists the funnels of the business, the newest first.
   */
  list(
    query: UpsellFunnelListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<UpsellFunnelListItemsDefaultPageNumberPagination, UpsellFunnelListItem> {
    return this._client.getAPIList('/upsell-funnels', DefaultPageNumberPagination<UpsellFunnelListItem>, {
      query,
      ...options,
    });
  }

  /**
   * Adds a funnel with the status `draft` and an empty draft.
   */
  create(body: UpsellFunnelCreateParams, options?: RequestOptions): APIPromise<UpsellFunnel> {
    return this._client.post('/upsell-funnels', { body, ...options });
  }

  /**
   * Gives one funnel with its live version and its draft.
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<UpsellFunnel> {
    return this._client.get(path`/upsell-funnels/${id}`, options);
  }

  /**
   * Changes the name of the funnel. The versions do not change.
   */
  update(id: string, body: UpsellFunnelUpdateParams, options?: RequestOptions): APIPromise<UpsellFunnel> {
    return this._client.patch(path`/upsell-funnels/${id}`, { body, ...options });
  }

  /**
   * Replaces the draft of the funnel. The live version does not change until the
   * next publish. The response has new offer IDs, which the next request can use as
   * offer keys.
   */
  updateDraft(
    id: string,
    body: UpsellFunnelUpdateDraftParams,
    options?: RequestOptions,
  ): APIPromise<UpsellFunnel> {
    return this._client.put(path`/upsell-funnels/${id}/draft`, { body, ...options });
  }

  /**
   * Makes the draft the live version of the funnel.
   */
  publish(id: string, options?: RequestOptions): APIPromise<UpsellFunnel> {
    return this._client.post(path`/upsell-funnels/${id}/publish`, options);
  }

  /**
   * Stops the offers of a live funnel. The funnel goes back to `draft` and keeps its
   * offers.
   */
  unpublish(id: string, options?: RequestOptions): APIPromise<UpsellFunnel> {
    return this._client.post(path`/upsell-funnels/${id}/unpublish`, options);
  }

  /**
   * Archives the funnel. A live funnel stops its offers. The funnel keeps its offers
   * for a restore.
   */
  archive(id: string, options?: RequestOptions): APIPromise<UpsellFunnel> {
    return this._client.post(path`/upsell-funnels/${id}/archive`, options);
  }

  /**
   * Puts an archived funnel back to `draft`.
   */
  restore(id: string, options?: RequestOptions): APIPromise<UpsellFunnel> {
    return this._client.post(path`/upsell-funnels/${id}/restore`, options);
  }

  /**
   * Gives the result of each offer of one version, and the paths of the customers.
   * The counts can be some minutes late.
   */
  retrieveReport(
    id: string,
    query: UpsellFunnelRetrieveReportParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<UpsellReport> {
    return this._client.get(path`/upsell-funnels/${id}/report`, { query, ...options });
  }

  /**
   * Gives the products and the collections that live funnels hold, and the products
   * that can be an upgrade of `upgrade_from`. A publish can still refuse a product.
   */
  retrieveProductOptions(
    query: UpsellFunnelRetrieveProductOptionsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<UpsellProductOptions> {
    return this._client.get('/upsell-funnels/product-options', { query, ...options });
  }
}

export type UpsellFunnelListItemsDefaultPageNumberPagination =
  DefaultPageNumberPagination<UpsellFunnelListItem>;

export interface UpsellDraftOffer {
  /**
   * The name of the offer in this request. The server gives each saved offer a new
   * ID.
   */
  key: string;

  /**
   * `purchase` sells one more product. `upgrade` replaces the subscription of the
   * first payment.
   */
  kind: UpsellOfferKind;

  product_id: string;

  /**
   * The key of the next offer after an accept. Only the first offer can have it.
   */
  accepted?: string | null;

  addons?: Array<UpsellOfferAddon>;

  /**
   * A customer who does not match the condition skips the offer.
   */
  condition?: UpsellOfferCondition | null;

  /**
   * The key of the next offer after a decline, a skip or a timeout. Only the first
   * offer can have it.
   */
  declined?: string | null;

  discount_id?: string | null;

  headline?: string | null;

  /**
   * 300, 600 or 900 seconds. `null` means that the offer has no timer.
   */
  timer_seconds?: number | null;
}

/**
 * An upsell funnel with its live version and its draft.
 */
export interface UpsellFunnel {
  id: string;

  created_at: string;

  name: string;

  /**
   * The status of an upsell funnel. Only a live funnel shows offers.
   */
  status: UpsellFunnelStatus;

  updated_at: string;

  /**
   * The changes that are not published. `null` when a live funnel has no changes.
   */
  draft?: UpsellFunnelVersion | null;

  /**
   * The version that customers see. `null` when the funnel is not live.
   */
  live_version?: UpsellFunnelVersion | null;
}

/**
 * The full draft of a funnel. It replaces the stored draft.
 */
export interface UpsellFunnelDraft {
  offers: Array<UpsellDraftOffer>;

  /**
   * One or more products, or exactly one collection.
   */
  triggers: Array<UpsellFunnelTrigger>;

  /**
   * The key of the first offer. Necessary when the draft has offers.
   */
  first_offer?: string | null;
}

/**
 * `triggers` and `offer_count` come from the live version, or from the draft of a
 * funnel that is not live.
 */
export interface UpsellFunnelListItem {
  id: string;

  created_at: string;

  /**
   * For a live funnel, `true` means that it has changes to publish. Always `true`
   * for a funnel that is not live.
   */
  has_draft: boolean;

  name: string;

  offer_count: number;

  /**
   * The status of an upsell funnel. Only a live funnel shows offers.
   */
  status: UpsellFunnelStatus;

  triggers: Array<UpsellTriggerSummary>;

  updated_at: string;

  live_version_id?: string | null;
}

/**
 * The status of an upsell funnel. Only a live funnel shows offers.
 */
export type UpsellFunnelStatus = 'draft' | 'live' | 'archived';

/**
 * A product or a collection that starts the funnel.
 */
export interface UpsellFunnelTrigger {
  /**
   * The ID of the product or of the collection.
   */
  ref_id: string;

  /**
   * The kind of item that `ref_id` of a trigger names.
   */
  scope: UpsellTriggerScope;
}

export interface UpsellFunnelVersion {
  id: string;

  offers: Array<UpsellOffer>;

  triggers: Array<UpsellFunnelTrigger>;

  version_no: number;

  /**
   * The ID of the first offer.
   */
  first_offer?: string | null;

  /**
   * `null` for a draft.
   */
  published_at?: string | null;
}

export interface UpsellLiveCollection {
  collection_id: string;

  funnel_id: string;

  funnel_name: string;
}

export interface UpsellLiveProduct {
  funnel_id: string;

  funnel_name: string;

  product_id: string;

  /**
   * The trigger collection, when the funnel holds the product through a collection.
   */
  collection_id?: string | null;
}

/**
 * An offer of a version. A client can send the IDs back as the keys of a draft.
 */
export interface UpsellOffer {
  /**
   * The ID of the offer. Each save of the draft gives new IDs.
   */
  id: string;

  addons: Array<UpsellOfferAddon>;

  /**
   * `purchase` sells one more product. `upgrade` replaces the subscription of the
   * first payment.
   */
  kind: UpsellOfferKind;

  product_id: string;

  /**
   * The ID of the next offer after an accept.
   */
  accepted?: string | null;

  /**
   * A customer who does not match the condition skips the offer.
   */
  condition?: UpsellOfferCondition | null;

  /**
   * The ID of the next offer after a decline, a skip or a timeout.
   */
  declined?: string | null;

  discount_id?: string | null;

  headline?: string | null;

  /**
   * `null` means that the offer has no timer.
   */
  timer_seconds?: number | null;
}

/**
 * An add-on that the customer can add to the offer product.
 */
export interface UpsellOfferAddon {
  addon_id: string;

  /**
   * The quantity that the offer shows first.
   */
  default_quantity: number;

  max_quantity: number;
}

/**
 * A customer who does not match the condition skips the offer.
 */
export type UpsellOfferCondition =
  | UpsellOfferCondition.OneClickAvailable
  | UpsellOfferCondition.CountryIn
  | UpsellOfferCondition.ProductBoughtIn;

export namespace UpsellOfferCondition {
  /**
   * The customer can pay for the offer with one click.
   */
  export interface OneClickAvailable {
    kind: 'one_click_available';

    /**
     * The customer can pay for the offer with one click.
     */
    params: unknown;
  }

  /**
   * The billing country of the first payment is one of `countries`.
   */
  export interface CountryIn {
    kind: 'country_in';

    /**
     * The billing country of the first payment is one of `countries`.
     */
    params: CountryIn.Params;
  }

  export namespace CountryIn {
    /**
     * The billing country of the first payment is one of `countries`.
     */
    export interface Params {
      countries: Array<MiscAPI.CountryCode>;
    }
  }

  /**
   * The first payment has one of `product_ids`. The funnel trigger must be a
   * collection.
   */
  export interface ProductBoughtIn {
    kind: 'product_bought_in';

    /**
     * The first payment has one of `product_ids`. The funnel trigger must be a
     * collection.
     */
    params: ProductBoughtIn.Params;
  }

  export namespace ProductBoughtIn {
    /**
     * The first payment has one of `product_ids`. The funnel trigger must be a
     * collection.
     */
    export interface Params {
      product_ids: Array<string>;
    }
  }
}

/**
 * `purchase` sells one more product. `upgrade` replaces the subscription of the
 * first payment.
 */
export type UpsellOfferKind = 'purchase' | 'upgrade';

/**
 * The facts that a product picker shows. Publish makes the decision.
 */
export interface UpsellProductOptions {
  /**
   * Each active collection that is a live trigger, or that has a product with a live
   * trigger. A collection has one row for each funnel.
   */
  live_collections: Array<UpsellLiveCollection>;

  /**
   * Each product that a live funnel holds.
   */
  live_products: Array<UpsellLiveProduct>;

  /**
   * The products that can be an upgrade of `upgrade_from`. Empty without
   * `upgrade_from`.
   */
  upgrade_products: Array<UpsellUpgradeProduct>;
}

/**
 * The result of one version of a funnel.
 */
export interface UpsellReport {
  /**
   * The paths of the customers. An edge with no customer is not in the list.
   */
  edges: Array<UpsellReportEdge>;

  /**
   * How many journeys started in the date range.
   */
  journeys: number;

  /**
   * Each offer of the version, the first offer first.
   */
  offers: Array<UpsellReportOffer>;

  version_no: number;
}

export interface UpsellReportEdge {
  count: number;

  /**
   * `start` or an offer ID.
   */
  from: string;

  /**
   * An offer ID, `ended`, or `open` for an offer with no result at this time.
   */
  to: string;

  /**
   * The result of the offer `from`: `accepted`, `declined`, `timed_out`, `skipped`,
   * `failed` or `open`. `null` when `from` is `start`.
   */
  outcome?: string | null;
}

export interface UpsellReportOffer {
  accepted: number;

  /**
   * How many customers selected "No thanks".
   */
  declined: number;

  failed: number;

  /**
   * `purchase` sells one more product. `upgrade` replaces the subscription of the
   * first payment.
   */
  kind: UpsellOfferKind;

  offer_id: string;

  /**
   * The offers with no result at this time.
   */
  open: number;

  product_id: string;

  /**
   * One item for each currency.
   */
  revenue: Array<UpsellReportRevenue>;

  /**
   * How many customers saw the offer. It includes each result other than `skipped`.
   */
  shown: number;

  skipped: number;

  timed_out: number;

  /**
   * A customer who does not match the condition skips the offer.
   */
  condition?: UpsellOfferCondition | null;

  product_name?: string | null;

  /**
   * `accepted` divided by `shown`, from 0 to 1. `null` when no customer saw the
   * offer.
   */
  take_rate?: number | null;
}

/**
 * The succeeded payments of an offer in one currency. A refund does not decrease
 * the amount.
 */
export interface UpsellReportRevenue {
  /**
   * In the smallest unit of the currency.
   */
  amount: number;

  currency: string;

  payments: number;
}

/**
 * The kind of item that `ref_id` of a trigger names.
 */
export type UpsellTriggerScope = 'product' | 'collection';

export interface UpsellTriggerSummary {
  ref_id: string;

  /**
   * The kind of item that `ref_id` of a trigger names.
   */
  scope: UpsellTriggerScope;

  /**
   * The name of the product or of the collection.
   */
  name?: string | null;
}

export interface UpsellUpgradeProduct {
  product_id: string;

  name?: string | null;
}

export interface UpsellFunnelListParams extends DefaultPageNumberPaginationParams {
  /**
   * With no status, the list has the funnels of each status.
   */
  status?: UpsellFunnelStatus;
}

export interface UpsellFunnelCreateParams {
  /**
   * The name that the merchant sees. Customers do not see it.
   */
  name: string;
}

export interface UpsellFunnelUpdateParams {
  /**
   * The name that the merchant sees. Customers do not see it.
   */
  name: string;
}

export interface UpsellFunnelUpdateDraftParams {
  offers: Array<UpsellDraftOffer>;

  /**
   * One or more products, or exactly one collection.
   */
  triggers: Array<UpsellFunnelTrigger>;

  /**
   * The key of the first offer. Necessary when the draft has offers.
   */
  first_offer?: string | null;
}

export interface UpsellFunnelRetrieveReportParams {
  /**
   * The report counts the journeys that started at or after this time. The default
   * is 30 days before `to`.
   */
  from?: string;

  /**
   * The end of the date range. The default is now, and a later time counts as now.
   * The range can have a maximum of 366 days.
   */
  to?: string;

  /**
   * The number of a published version. The default is the live version.
   */
  version?: number;
}

export interface UpsellFunnelRetrieveProductOptionsParams {
  /**
   * The trigger product of an upgrade offer. The response then has
   * `upgrade_products`.
   */
  upgrade_from?: string;
}

export declare namespace UpsellFunnels {
  export {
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
}
