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
   * Dodo's fee for this dispute, net of reversals. It changes when the dispute is
   * resolved through Visa RDR. Null when no fee applies.
   */
  fee?: MiscAPI.FeeAmount | null;

  /**
   * Whether the dispute was resolved by Rapid Dispute Resolution
   */
  is_resolved_by_rdr?: boolean | null;

  /**
   * Reason for the dispute
   */
  reason?: string | null;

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
   * Whether the dispute was resolved by Rapid Dispute Resolution
   */
  is_resolved_by_rdr?: boolean | null;
}

export interface DisputeListParams extends DefaultPageNumberPaginationParams {
  /**
   * Get events after this created time
   */
  created_at_gte?: string;

  /**
   * Get events created before this time
   */
  created_at_lte?: string;

  /**
   * Filter by customer_id
   */
  customer_id?: string;

  /**
   * Filter by dispute stage
   */
  dispute_stage?: 'pre_dispute' | 'dispute' | 'pre_arbitration';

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
