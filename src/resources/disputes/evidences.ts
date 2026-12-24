// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Evidences extends APIResource {
  /**
   * List the evidences of a dispute, newest first.
   */
  list(
    disputeID: string,
    query: EvidenceListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DisputeEvidencesDefaultPageNumberPagination, DisputeEvidence> {
    return this._client.getAPIList(
      path`/disputes/${disputeID}/evidences`,
      DefaultPageNumberPagination<DisputeEvidence>,
      { query, ...options },
    );
  }

  /**
   * Get one evidence of a dispute.
   */
  retrieve(
    evidenceID: string,
    params: EvidenceRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<DisputeEvidence> {
    const { dispute_id } = params;
    return this._client.get(path`/disputes/${dispute_id}/evidences/${evidenceID}`, options);
  }
}

export type DisputeEvidencesDefaultPageNumberPagination = DefaultPageNumberPagination<DisputeEvidence>;

export interface DisputeEvidence {
  /**
   * Unique identifier for the evidence record
   */
  id: string;

  /**
   * When the evidence was created
   */
  created_at: string;

  /**
   * The files of the evidence. For an evidence from before the file list, the files
   * are `evidence_doc_id` and `access_log_id`.
   */
  files: Array<DisputeEvidenceFile>;

  /**
   * UUID of the access log
   */
  access_log_id?: string | null;

  /**
   * The dispute ID this evidence is associated with
   */
  dispute_id?: string | null;

  /**
   * UUID of the evidence document
   */
  evidence_doc_id?: string | null;

  /**
   * Details about the product or service
   */
  product_service_details?: string | null;

  /**
   * Product type
   */
  product_type?: string | null;

  /**
   * Reason why the merchant believes they should win the dispute
   */
  reason_to_win?: string | null;

  /**
   * Remarks about the evidence
   */
  remarks?: string | null;
}

/**
 * A file of the evidence in a response.
 */
export interface DisputeEvidenceFile {
  /**
   * The ID of the file. Only the dashboard can download the file.
   */
  file_id: string;

  /**
   * The content type of the file, for example `application/pdf`. Null for a file of
   * an evidence from before the file list.
   */
  content_type?: string | null;

  /**
   * The type of the file.
   */
  evidence_type?: EvidenceFileType | null;

  /**
   * The file name. Null for a file of an evidence from before the file list.
   */
  file_name?: string | null;

  /**
   * The size of the file in bytes. Null for a file of an evidence from before the
   * file list.
   */
  size_bytes?: number | null;
}

/**
 * A file of the evidence in the request.
 */
export interface EvidenceFileInput {
  /**
   * The ID of the uploaded file, from `POST /disputes/{dispute_id}/evidence-files`
   * or `POST /dashboard/private-files`.
   */
  file_id: string;

  /**
   * The file name to show, for example `receipt.pdf`.
   */
  file_name: string;

  /**
   * The type of the file.
   */
  evidence_type?: EvidenceFileType | null;
}

/**
 * The type of an evidence file.
 */
export type EvidenceFileType =
  | 'receipt'
  | 'customer_communication'
  | 'shipping_documentation'
  | 'service_documentation'
  | 'refund_policy'
  | 'cancellation_policy'
  | 'terms_of_service'
  | 'access_activity_log'
  | 'other';

export interface EvidenceListParams extends DefaultPageNumberPaginationParams {}

export interface EvidenceRetrieveParams {
  /**
   * Dispute ID
   */
  dispute_id: string;
}

export declare namespace Evidences {
  export {
    type DisputeEvidence as DisputeEvidence,
    type DisputeEvidenceFile as DisputeEvidenceFile,
    type EvidenceFileInput as EvidenceFileInput,
    type EvidenceFileType as EvidenceFileType,
    type DisputeEvidencesDefaultPageNumberPagination as DisputeEvidencesDefaultPageNumberPagination,
    type EvidenceListParams as EvidenceListParams,
    type EvidenceRetrieveParams as EvidenceRetrieveParams,
  };
}
