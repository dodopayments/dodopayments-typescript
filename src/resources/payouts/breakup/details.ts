// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultPageNumberPagination,
  type DefaultPageNumberPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Details extends APIResource {
  /**
   * Returns paginated individual balance ledger entries for a payout. Each entry is
   * converted into the payout's currency at the rate the payout settled at. Supports
   * pagination via `page_size` (default 10, max 100) and `page_number` (default 0)
   * query parameters. A settlement batch payout shows a row in the payout currency
   * at its native amount, and a row in a different currency at the mid-market rate
   * of the payout's conversion. The `currency_conversion` line holds only the
   * conversion fee. `unattributed` is the payout amount less the sum of its rows in
   * the payout currency.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const detailListResponse of client.payouts.breakup.details.list(
   *   'pyt_zFTrrn4sk3x3y2vjDBW3T',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    payoutID: string,
    query: DetailListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DetailListResponsesDefaultPageNumberPagination, DetailListResponse> {
    return this._client.getAPIList(
      path`/payouts/${payoutID}/breakup/details`,
      DefaultPageNumberPagination<DetailListResponse>,
      { query, ...options },
    );
  }

  /**
   * Downloads the complete payout breakup as a CSV file. Each row represents a
   * balance ledger entry with columns: Ledger ID, Event Type, Original Amount,
   * Original Currency, Reference Object ID, Description, Created At, USD Equivalent
   * Amount, and Payout Currency Amount. A settlement batch payout shows a row in the
   * payout currency at its native amount, and a row in a different currency at the
   * mid-market rate of the payout's conversion. The `currency_conversion` line holds
   * only the conversion fee.
   *
   * @example
   * ```ts
   * await client.payouts.breakup.details.downloadCsv(
   *   'pyt_zFTrrn4sk3x3y2vjDBW3T',
   * );
   * ```
   */
  downloadCsv(payoutID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.get(path`/payouts/${payoutID}/breakup/details/csv`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Downloads the complete payout breakup as an XLSX workbook. The workbook has the
   * same 9 columns and rows as the CSV download. A null value is an empty cell. A
   * breakup over 100000 rows is refused with a 422.
   *
   * @example
   * ```ts
   * const response =
   *   await client.payouts.breakup.details.downloadXlsx(
   *     'pyt_zFTrrn4sk3x3y2vjDBW3T',
   *   );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  downloadXlsx(payoutID: string, options?: RequestOptions): APIPromise<Response> {
    return this._client.get(path`/payouts/${payoutID}/breakup/details/xlsx`, {
      ...options,
      headers: buildHeaders([
        { Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
        options?.headers,
      ]),
      __binaryResponse: true,
    });
  }
}

export type DetailListResponsesDefaultPageNumberPagination = DefaultPageNumberPagination<DetailListResponse>;

/**
 * Individual balance ledger entry for a payout, converted into the payout's
 * currency.
 */
export interface DetailListResponse {
  /**
   * Unique identifier of the balance ledger entry.
   */
  id: string;

  /**
   * Timestamp when this entry was created.
   */
  created_at: string;

  /**
   * The type of balance ledger event (e.g., "payment", "refund", "dispute",
   * "payment_fees").
   */
  event_type: string;

  /**
   * Original amount in the original currency, in that currency's smallest unit
   * (cents for USD, yen for JPY, fils for KWD).
   */
  original_amount: number;

  /**
   * Original currency as ISO 4217 code (e.g., "USD", "EUR").
   */
  original_currency: string;

  /**
   * Amount in the payout's currency, in that currency's smallest unit (cents for
   * USD, yen for JPY, fils for KWD). The entry is converted at the rate the payout
   * settled at. These amounts sum to the value of the entries, which can be less
   * than the payout: the grouped breakup reports the difference as `unattributed`. A
   * settlement batch payout shows the native amount of a row in the payout's
   * currency. A row in a different currency shows its value at the mid-market rate
   * of the payout's conversion. The conversion leg of that currency shows the
   * difference.
   */
  payout_currency_amount: number;

  /**
   * USD equivalent of the original amount (in cents).
   */
  usd_equivalent_amount: number;

  /**
   * Human-readable description of the transaction.
   */
  description?: string | null;

  /**
   * ID of the related object (e.g., payment ID, refund ID) if applicable.
   */
  reference_object_id?: string | null;
}

export interface DetailListParams extends DefaultPageNumberPaginationParams {}

export declare namespace Details {
  export {
    type DetailListResponse as DetailListResponse,
    type DetailListResponsesDefaultPageNumberPagination as DetailListResponsesDefaultPageNumberPagination,
    type DetailListParams as DetailListParams,
  };
}
