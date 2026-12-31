// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class EvidenceFiles extends APIResource {
  /**
   * Create an upload URL for one evidence file of the dispute. Upload the file to
   * this URL. Then send its `file_id` in the challenge request.
   */
  create(disputeID: string, options?: RequestOptions): APIPromise<EvidenceFileUpload> {
    return this._client.post(path`/disputes/${disputeID}/evidence-files`, options);
  }
}

/**
 * The upload URL of one evidence file.
 */
export interface EvidenceFileUpload {
  /**
   * The time after which the upload URL is not valid.
   */
  expires_at: string;

  /**
   * The ID of the evidence file. Put this ID in `files` of
   * `POST /disputes/{dispute_id}/challenge`.
   */
  file_id: string;

  /**
   * Send the file bytes to this URL with an HTTP PUT request before `expires_at`.
   * The file must be a PDF, JPG, PNG or ZIP file of a maximum of 5 MB.
   */
  upload_url: string;
}

export declare namespace EvidenceFiles {
  export { type EvidenceFileUpload as EvidenceFileUpload };
}
