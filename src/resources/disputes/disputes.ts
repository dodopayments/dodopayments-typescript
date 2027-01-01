// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as MiscAPI from '../misc';
import * as PaymentsAPI from '../payments';
import * as EvidenceFilesAPI from './evidence-files';
import { EvidenceFileUpload, EvidenceFiles } from './evidence-files';
import * as EvidencesAPI from './evidences';
import {
  DisputeEvidence,
  DisputeEvidenceFile,
  DisputeEvidencesDefaultPageNumberPagination,
  EvidenceFileInput,
  EvidenceFileType,
  EvidenceListParams,
  EvidenceRetrieveParams,
  Evidences,
} from './evidences';
import { APIPromise } from '../../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Disputes extends APIResource {
  evidences: EvidencesAPI.Evidences = new EvidencesAPI.Evidences(this._client);
  evidenceFiles: EvidenceFilesAPI.EvidenceFiles = new EvidenceFilesAPI.EvidenceFiles(this._client);

  list(
    query: DisputeListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DisputeListResponsesDefaultPageNumberPagination, DisputeListResponse> {
    return this._client.getAPIList('/disputes', DefaultPageNumberPagination<DisputeListResponse>, {
      query,
      ...options,
    });
  }

  retrieve(disputeID: string, options?: RequestOptions): APIPromise<GetDispute> {
    return this._client.get(path`/disputes/${disputeID}`, options);
  }

  /**
   * Accept an open dispute.
   */
  accept(disputeID: string, options?: RequestOptions): APIPromise<GetDispute> {
    return this._client.post(path`/disputes/${disputeID}/accept`, options);
  }

  /**
   * If the dispute has a draft evidence from the dashboard, the draft becomes the
   * evidence. Each field that you send replaces the draft value. Each field that you
   * do not send keeps the draft value. A `files` list replaces the draft files.
   */
  challenge(
    disputeID: string,
    body: DisputeChallengeParams,
    options?: RequestOptions,
  ): APIPromise<GetDispute> {
    return this._client.post(path`/disputes/${disputeID}/challenge`, { body, ...options });
  }
}

export type DisputeListResponsesDefaultPageNumberPagination =
  DefaultPageNumberPagination<DisputeListResponse>;

export interface Dispute {
  /**
   * The amount involved in the dispute, represented as a string to accommodate
   * precision.
   */
  amount: string;

  /**
   * The unique identifier of the business involved in the dispute.
   */
  business_id: string;

  /**
   * The timestamp of when the dispute was created, in UTC.
   */
  created_at: string;

  /**
   * The currency of the disputed amount, represented as an ISO 4217 currency code.
   */
  currency: string;

  /**
   * The unique identifier of the dispute.
   */
  dispute_id: string;

  /**
   * The current stage of the dispute process.
   */
  dispute_stage: DisputeStage;

  /**
   * The current status of the dispute.
   */
  dispute_status: DisputeStatus;

  /**
   * The unique identifier of the payment associated with the dispute.
   */
  payment_id: string;

  /**
   * The time by which the merchant must respond to the dispute, in UTC. An open
   * dispute that has no response by this time is accepted.
   */
  respond_by: string;

  /**
   * Dodo's fee for this dispute, net of reversals. It changes when the dispute is
   * resolved through Visa RDR. Null when no fee applies.
   */
  fee?: MiscAPI.FeeAmount | null;

  /**
   * Whether the dispute was resolved by Rapid Dispute Resolution
   */
  is_resolved_by_rdr?: boolean | null;

  /**
   * Remarks
   */
  remarks?: string | null;
}

export type DisputeStage = 'pre_dispute' | 'dispute' | 'pre_arbitration';

export type DisputeStatus =
  | 'dispute_opened'
  | 'dispute_expired'
  | 'dispute_accepted'
  | 'dispute_cancelled'
  | 'dispute_challenged'
  | 'dispute_won'
  | 'dispute_lost';

export interface GetDispute {
  /**
   * The policy links that the customer accepted, one item for each brand.
   */
  accepted_policies: Array<PaymentsAPI.AcceptedPolicy>;

  /**
   * The amount involved in the dispute, represented as a string to accommodate
   * precision.
   */
  amount: string;

  /**
   * Brand id this dispute belongs to
   */
  brand_id: string;

  /**
   * The unique identifier of the business involved in the dispute.
   */
  business_id: string;

  /**
   * The timestamp of when the dispute was created, in UTC.
   */
  created_at: string;

  /**
   * The currency of the disputed amount, represented as an ISO 4217 currency code.
   */
  currency: string;

  /**
   * The customer who filed the dispute
   */
  customer: PaymentsAPI.CustomerLimitedDetails;

  /**
   * The unique identifier of the dispute.
   */
  dispute_id: string;

  /**
   * The current stage of the dispute process.
   */
  dispute_stage: DisputeStage;

  /**
   * The current status of the dispute.
   */
  dispute_status: DisputeStatus;

  /**
   * The unique identifier of the payment associated with the dispute.
   */
  payment_id: string;

  /**
   * Which processor handled the underlying payment. `stripe` / `adyen` for BYOP
   * routes (the merchant's own payment connector); `dodo` for everything Dodo
   * processed itself.
   */
  payment_provider: 'stripe' | 'adyen' | 'dodo';

  /**
   * The time by which the merchant must respond to the dispute, in UTC. An open
   * dispute that has no response by this time is accepted.
   */
  respond_by: string;

  /**
   * The last save of the draft evidence of the merchant. Null when the dispute has
   * no draft.
   */
  draft_updated_at?: string | null;

  /**
   * Dodo's fee for this dispute, net of reversals. It changes when the dispute is
   * resolved through Visa RDR. Null when no fee applies.
   */
  fee?: MiscAPI.FeeAmount | null;

  /**
   * Whether the dispute was resolved by Rapid Dispute Resolution
   */
  is_resolved_by_rdr?: boolean | null;

  /**
   * The card network that has the reason code in its code list, for example `visa`
   * or `upi`. If no list has the code, this is the network of the payment.
   */
  network?: string | null;

  /**
   * The reason code that the card network gave to the dispute, for example `10.4`.
   */
  network_reason_code?: string | null;

  /**
   * Reason for the dispute
   */
  reason?: string | null;

  /**
   * A short name for the dispute reason, for example "Fraud: card-absent
   * transaction".
   */
  reason_title?: string | null;

  /**
   * Remarks
   */
  remarks?: string | null;

  /**
   * The time when the customer accepted the policy links of the merchant at
   * checkout. For a payment of a subscription, this is the acceptance of the first
   * payment. Null when the customer accepted no policy links.
   */
  terms_accepted_at?: string | null;
}

export interface DisputeListResponse {
  /**
   * The amount involved in the dispute, represented as a string to accommodate
   * precision.
   */
  amount: string;

  /**
   * The unique identifier of the business involved in the dispute.
   */
  business_id: string;

  /**
   * The timestamp of when the dispute was created, in UTC.
   */
  created_at: string;

  /**
   * The currency of the disputed amount, represented as an ISO 4217 currency code.
   */
  currency: string;

  /**
   * The unique identifier of the dispute.
   */
  dispute_id: string;

  /**
   * The current stage of the dispute process.
   */
  dispute_stage: DisputeStage;

  /**
   * The current status of the dispute.
   */
  dispute_status: DisputeStatus;

  /**
   * The unique identifier of the payment associated with the dispute.
   */
  payment_id: string;

  /**
   * Which processor handled the underlying payment. `stripe` / `adyen` for BYOP
   * routes (the merchant's own payment connector); `dodo` for everything Dodo
   * processed itself.
   */
  payment_provider: 'stripe' | 'adyen' | 'dodo';

  /**
   * The time by which the merchant must respond to the dispute, in UTC. An open
   * dispute that has no response by this time is accepted.
   */
  respond_by: string;

  /**
   * The email of the customer who filed the dispute. Null when the dispute has no
   * customer.
   */
  customer_email?: string | null;

  /**
   * The last save of the draft evidence of the merchant. Null when the dispute has
   * no draft.
   */
  draft_updated_at?: string | null;

  /**
   * Whether the dispute was resolved by Rapid Dispute Resolution
   */
  is_resolved_by_rdr?: boolean | null;

  /**
   * The card network that has the reason code in its code list, for example `visa`
   * or `upi`. If no list has the code, this is the network of the payment.
   */
  network?: string | null;

  /**
   * The reason code that the card network gave to the dispute, for example `10.4`.
   */
  network_reason_code?: string | null;

  /**
   * A short name for the dispute reason, for example "Fraud: card-absent
   * transaction".
   */
  reason_title?: string | null;
}

export interface DisputeListParams extends DefaultPageNumberPaginationParams {
  /**
   * Get the disputes with an `amount` that is equal to or more than this value, in
   * the smallest unit of the dispute currency.
   */
  amount_gte?: number;

  /**
   * Get the disputes with an `amount` that is equal to or less than this value, in
   * the smallest unit of the dispute currency.
   */
  amount_lte?: number;

  /**
   * Filter by the billing country of the disputed payment. Each dispute in the list
   * is for a payment with one of these countries.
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
   * Get events after this created time
   */
  created_at_gte?: string;

  /**
   * Get events created before this time
   */
  created_at_lte?: string;

  /**
   * Filter by the currency of the disputed amount.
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
   * Filter by customer_id
   */
  customer_id?: string;

  /**
   * Filter by dispute stage
   */
  dispute_stage?: 'pre_dispute' | 'dispute' | 'pre_arbitration';

  /**
   * Filter by more than one stage. Each dispute in the list has one of these stages.
   * With `dispute_stage`, each dispute must also have that stage.
   */
  dispute_stages?: Array<DisputeStage>;

  /**
   * Filter by dispute status
   */
  dispute_status?:
    | 'dispute_opened'
    | 'dispute_expired'
    | 'dispute_accepted'
    | 'dispute_cancelled'
    | 'dispute_challenged'
    | 'dispute_won'
    | 'dispute_lost';

  /**
   * Filter by more than one status. Each dispute in the list has one of these
   * statuses. With `dispute_status`, each dispute must also have that status.
   */
  dispute_statuses?: Array<DisputeStatus>;

  /**
   * The column that sets the order. The default is `created_at`. With `respond_by`,
   * open disputes are first, then the deadline in the direction of `sort_order`. To
   * show the nearest deadline first, send `sort_order=asc`.
   */
  sort_by?: 'created_at' | 'respond_by';

  /**
   * The sort direction. The default is `desc`.
   */
  sort_order?: 'asc' | 'desc';
}

export interface DisputeChallengeParams {
  /**
   * The files of the evidence, a maximum of 10. Each file must be a PDF, JPG, PNG or
   * ZIP file of 5 MB or less. Get each `file_id` from
   * `POST /disputes/{dispute_id}/evidence-files`.
   */
  files?: Array<EvidencesAPI.EvidenceFileInput> | null;

  /**
   * Details about the product or the service.
   */
  product_service_details?: string | null;

  /**
   * The type of the product or of the service.
   */
  product_type?: string | null;

  /**
   * The reason that the merchant gives to win the dispute.
   */
  reason_to_win?: string | null;

  /**
   * Remarks about the evidence.
   */
  remarks?: string | null;
}

Disputes.Evidences = Evidences;
Disputes.EvidenceFiles = EvidenceFiles;

export declare namespace Disputes {
  export {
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
    Evidences as Evidences,
    type DisputeEvidence as DisputeEvidence,
    type DisputeEvidenceFile as DisputeEvidenceFile,
    type EvidenceFileInput as EvidenceFileInput,
    type EvidenceFileType as EvidenceFileType,
    type DisputeEvidencesDefaultPageNumberPagination as DisputeEvidencesDefaultPageNumberPagination,
    type EvidenceListParams as EvidenceListParams,
    type EvidenceRetrieveParams as EvidenceRetrieveParams,
  };

  export { EvidenceFiles as EvidenceFiles, type EvidenceFileUpload as EvidenceFileUpload };
}
