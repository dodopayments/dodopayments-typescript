// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as MiscAPI from '../misc';
import * as TranslationsAPI from './translations';
import {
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

export class Addons extends APIResource {
  translations: TranslationsAPI.Translations = new TranslationsAPI.Translations(this._client);

  /**
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const addonResponse of client.addons.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: AddonListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AddonResponsesDefaultPageNumberPagination, AddonResponse> {
    return this._client.getAPIList('/addons', DefaultPageNumberPagination<AddonResponse>, {
      query,
      ...options,
    });
  }

  /**
   * @example
   * ```ts
   * const addonResponse = await client.addons.create({
   *   currency: 'AED',
   *   name: 'name',
   *   tax_category: 'digital_products',
   * });
   * ```
   */
  create(body: AddonCreateParams, options?: RequestOptions): APIPromise<AddonResponse> {
    return this._client.post('/addons', { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const addonResponse = await client.addons.retrieve(
   *   'adn_NX1zdqW4Hbivsqz8vI9dc',
   * );
   * ```
   */
  retrieve(
    id: string,
    query: AddonRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AddonResponse> {
    return this._client.get(path`/addons/${id}`, { query, ...options });
  }

  /**
   * @example
   * ```ts
   * const addonResponse = await client.addons.update(
   *   'adn_NX1zdqW4Hbivsqz8vI9dc',
   * );
   * ```
   */
  update(id: string, body: AddonUpdateParams, options?: RequestOptions): APIPromise<AddonResponse> {
    return this._client.patch(path`/addons/${id}`, { body, ...options });
  }

  /**
   * @example
   * ```ts
   * const response = await client.addons.updateImages(
   *   'adn_NX1zdqW4Hbivsqz8vI9dc',
   * );
   * ```
   */
  updateImages(id: string, options?: RequestOptions): APIPromise<AddonUpdateImagesResponse> {
    return this._client.put(path`/addons/${id}/images`, options);
  }

  /**
   * @example
   * ```ts
   * await client.addons.delete('adn_NX1zdqW4Hbivsqz8vI9dc');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/addons/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * @example
   * ```ts
   * await client.addons.unarchive('adn_NX1zdqW4Hbivsqz8vI9dc');
   * ```
   */
  unarchive(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/addons/${id}/unarchive`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type AddonResponsesDefaultPageNumberPagination = DefaultPageNumberPagination<AddonResponse>;

/**
 * One tier of a Volume or Graduated add-on.
 */
export interface AddonPriceTier {
  /**
   * The first quantity of the tier. The first tier starts at 1.
   */
  min: number;

  /**
   * The price of one unit in this tier, in the lowest unit of the add-on currency.
   * It must be 0 or more.
   */
  unit_price: number;

  /**
   * The last quantity of the tier. Only the last tier has null, and it must have
   * null.
   */
  max?: number | null;
}

/**
 * The rule that calculates the line total of an add-on from its quantity.
 */
export type AddonPricingModel = 'flat' | 'volume' | 'graduated';

export interface AddonResponse {
  /**
   * id of the Addon
   */
  id: string;

  /**
   * Unique identifier for the business to which the addon belongs.
   */
  business_id: string;

  /**
   * Created time
   */
  created_at: string;

  /**
   * Currency of the Addon
   */
  currency: MiscAPI.Currency;

  /**
   * The minimum quantity of the addon for each unit of the product. A value of 1 or
   * more makes the addon required.
   */
  min_quantity: number;

  /**
   * Name of the Addon
   */
  name: string;

  /**
   * The unit price of a flat addon. For the volume and graduated pricing models, the
   * first tier price.
   */
  price: number;

  /**
   * The pricing model of the addon.
   */
  pricing_model: AddonPricingModel;

  /**
   * Tax category applied to this Addon
   */
  tax_category: MiscAPI.TaxCategory;

  /**
   * When the addon bills in a trial of its subscription.
   */
  trial_billing: AddonTrialBilling;

  /**
   * Updated time
   */
  updated_at: string;

  /**
   * Optional description of the Addon
   */
  description?: string | null;

  /**
   * Image of the Addon
   */
  image?: string | null;

  /**
   * The maximum quantity of the addon for each unit of the product. Null means no
   * limit.
   */
  max_quantity?: number | null;

  /**
   * The tiers of a volume or a graduated addon. Absent for a flat addon.
   */
  price_tiers?: Array<AddonPriceTier> | null;
}

/**
 * When an add-on bills while its subscription is in a trial. Outside a trial, both
 * settings bill as a normal add-on.
 */
export type AddonTrialBilling = 'at_trial_end' | 'upfront';

/**
 * The tiers that set the price of a Volume or Graduated line, with the quantity
 * and the amount of each tier.
 */
export interface PriceBreakdown {
  /**
   * The currency of the tier prices and amounts: the add-on currency.
   */
  currency: MiscAPI.Currency;

  /**
   * The pricing model of the line. It is `volume` or `graduated`.
   */
  model: AddonPricingModel;

  /**
   * All the tiers of the add-on when the price was calculated, in the order of
   * `min`.
   */
  tiers: Array<PriceBreakdown.Tier>;
}

export namespace PriceBreakdown {
  /**
   * One tier of a [`PriceBreakdown`].
   */
  export interface Tier {
    /**
     * `quantity` × `unit_price`, before discounts.
     */
    amount: number;

    min: number;

    /**
     * The units of the line in this tier. It is 0 when the quantity does not reach the
     * tier.
     */
    quantity: number;

    /**
     * The price of one unit in this tier, in the lowest unit of the add-on currency.
     */
    unit_price: number;

    /**
     * Null for the last tier.
     */
    max?: number | null;
  }
}

export interface AddonUpdateImagesResponse {
  image_id: string;

  url: string;
}

export interface AddonListParams extends DefaultPageNumberPaginationParams {
  /**
   * List archived addons. The default is false.
   */
  archived?: boolean;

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

export interface AddonCreateParams {
  /**
   * The currency of the Addon
   */
  currency: MiscAPI.Currency;

  /**
   * Name of the Addon
   */
  name: string;

  /**
   * Tax category applied to this Addon
   */
  tax_category: MiscAPI.TaxCategory;

  /**
   * Optional description of the Addon
   */
  description?: string | null;

  /**
   * The maximum quantity of the addon for each unit of the product. It must be equal
   * to or more than `min_quantity`, and 1 or more. Omit it for no limit.
   */
  max_quantity?: number | null;

  /**
   * The minimum quantity of the addon for each unit of the product. A value of 1 or
   * more makes the addon required. The default is 0.
   */
  min_quantity?: number;

  /**
   * The unit price of a flat addon. It is necessary for the flat pricing model. For
   * the volume and graduated pricing models, the server stores the first tier price.
   */
  price?: number | null;

  /**
   * The tiers of a volume or a graduated addon: 2 to 20 tiers. The first tier starts
   * at 1. Each next tier starts at the max of the previous tier plus 1. Only the
   * last tier has a null max. A volume tier needs a unit_price of 1 or more. A
   * graduated tier can have a unit_price of 0, but not all tiers.
   */
  price_tiers?: Array<AddonPriceTier> | null;

  /**
   * The pricing model of the addon. The default is `flat`.
   */
  pricing_model?: AddonPricingModel;

  /**
   * When the addon bills in a trial of its subscription. `at_trial_end` (the
   * default) bills it with the plan at the trial end. `upfront` charges it at signup
   * and at each change in the trial, for the time until the trial end.
   */
  trial_billing?: AddonTrialBilling;
}

export interface AddonRetrieveParams {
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

export interface AddonUpdateParams {
  /**
   * The currency of the Addon
   */
  currency?: MiscAPI.Currency | null;

  /**
   * Description of the Addon, optional and must be at most 1000 characters.
   */
  description?: string | null;

  /**
   * Addon image id after its uploaded to S3. Pass `null` to remove the existing
   * image, omit to keep it unchanged.
   */
  image_id?: string | null;

  /**
   * The maximum quantity of the addon for each unit of the product. Pass `null` to
   * remove the limit, omit to keep it unchanged. Current subscriptions do not
   * change.
   */
  max_quantity?: number | null;

  /**
   * The minimum quantity of the addon for each unit of the product. A value of 1 or
   * more makes the addon required. Omit it to keep the current value. Current
   * subscriptions do not change.
   */
  min_quantity?: number | null;

  /**
   * Name of the Addon, optional and must be at most 100 characters.
   */
  name?: string | null;

  /**
   * The unit price of a flat addon. For the volume and graduated pricing models, the
   * server stores the first tier price.
   */
  price?: number | null;

  /**
   * The tiers of a volume or a graduated addon. Omit them to keep the current tiers.
   * A change to the flat pricing model removes the tiers.
   */
  price_tiers?: Array<AddonPriceTier> | null;

  /**
   * The pricing model of the addon. Omit it to keep the current model. A change
   * applies to new carts and later changes, not to renewals.
   */
  pricing_model?: AddonPricingModel | null;

  /**
   * Tax category of the Addon.
   */
  tax_category?: MiscAPI.TaxCategory | null;

  /**
   * When the addon bills in a trial of its subscription. Omit it to keep the current
   * value. A change applies to new signups and later changes, not to complete
   * charges.
   */
  trial_billing?: AddonTrialBilling | null;
}

Addons.Translations = Translations;

export declare namespace Addons {
  export {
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
    Translations as Translations,
    type TranslationListParams as TranslationListParams,
    type TranslationUpdateParams as TranslationUpdateParams,
    type TranslationDeleteParams as TranslationDeleteParams,
  };
}
