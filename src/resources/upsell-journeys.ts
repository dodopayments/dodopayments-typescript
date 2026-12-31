// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as MiscAPI from './misc';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class UpsellJourneys extends APIResource {
  /**
   * Gives the offers that a customer got after a first payment, with the payments of
   * each offer.
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<UpsellJourney> {
    return this._client.get(path`/upsell-journeys/${id}`, options);
  }
}

/**
 * The journey that one first payment started, for the merchant.
 */
export interface UpsellJourney {
  id: string;

  created_at: string;

  customer_id: string;

  /**
   * The customer gets no offer after this time.
   */
  expires_at: string;

  first_payment_id: string;

  funnel_id: string;

  /**
   * The state of an upsell journey.
   */
  status: UpsellJourneyStatus;

  /**
   * The offers of the journey, in the order that the customer reached them.
   */
  steps: Array<UpsellJourneyStep>;

  /**
   * The version of the funnel that the customer saw.
   */
  version_no: number;
}

/**
 * The state of an upsell journey.
 */
export type UpsellJourneyStatus = 'active' | 'completed' | 'expired';

export interface UpsellJourneyStep {
  created_at: string;

  /**
   * The currency of the first payment.
   */
  currency: MiscAPI.Currency;

  offer_id: string;

  /**
   * The state of one offer in a journey.
   */
  outcome: UpsellStepOutcome;

  /**
   * Each payment of the offer, also a failed one. The oldest comes first.
   */
  payment_ids: Array<string>;

  /**
   * The position of the offer in the journey. The first offer has `1`.
   */
  seq: number;

  updated_at: string;

  /**
   * `null` for an offer that the customer did not see.
   */
  pay_mode?: UpsellPayMode | null;

  /**
   * The price that the customer saw, with tax, in the smallest unit of `currency`.
   */
  quote_total?: number | null;
}

/**
 * How the customer pays for an offer.
 */
export type UpsellPayMode = 'one_click' | 'wallet' | 'form';

/**
 * The state of one offer in a journey.
 */
export type UpsellStepOutcome =
  'shown' | 'skipped' | 'paying' | 'processing' | 'accepted' | 'declined' | 'timed_out' | 'failed';

export declare namespace UpsellJourneys {
  export {
    type UpsellJourney as UpsellJourney,
    type UpsellJourneyStatus as UpsellJourneyStatus,
    type UpsellJourneyStep as UpsellJourneyStep,
    type UpsellPayMode as UpsellPayMode,
    type UpsellStepOutcome as UpsellStepOutcome,
  };
}
