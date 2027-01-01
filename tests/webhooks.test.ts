// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { createHmac } from 'node:crypto';
import type { IncomingHttpHeaders } from 'node:http';
import { WebhookVerificationError as StandardWebhooksError } from 'standardwebhooks';
import DodoPayments, { WebhookVerificationError } from 'dodopayments';
import vectors from './webhook-vectors.json';

const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
const { key } = vectors;

const sign = (timestamp: string, payload: string) =>
  'v1,' +
  createHmac('sha256', Buffer.from(key.slice('whsec_'.length), 'base64'))
    .update('msg_1.' + timestamp + '.' + payload)
    .digest('base64');

const valuesByName = (lines: [string, string][]) => {
  const values: Record<string, string[]> = { ':path': ['/webhook'], host: ['localhost'] };
  for (const [name, value] of lines) (values[name] ??= []).push(value);
  return Object.entries(values);
};

describe.each([
  ['a Headers object', (lines: [string, string][]) => new Headers(lines)],
  [
    'the Headers object of another library',
    (lines: [string, string][]) =>
      ({ [Symbol.iterator]: () => new Headers(lines)[Symbol.iterator]() }) as Headers,
  ],
  [
    'an object of strings',
    (lines: [string, string][]): IncomingHttpHeaders =>
      Object.fromEntries(valuesByName(lines).map(([name, values]) => [name, values.join(', ')])),
  ],
  [
    'an object of arrays',
    (lines: [string, string][]): NodeJS.Dict<string[]> => Object.fromEntries(valuesByName(lines)),
  ],
])('unwrap with %s', (_, toHeaders) => {
  test.each(vectors.cases)('$name', (vector) => {
    const payload = vector.payload ?? vectors.payload;
    const timestamp = String(Math.floor(Date.now() / 1000) + vector.timestamp_offset_seconds);
    const values: Record<string, string> = {
      timestamp,
      signature: sign(timestamp, payload),
      wrong_signature: sign(timestamp, 'other'),
    };
    const lines = vector.headers.map(([name, value]): [string, string] => [
      name!,
      value!.replace(/{(\w+)}/g, (_, placeholder) => values[placeholder]!),
    ]);
    const unwrap = () => client.webhooks.unwrap(payload, { headers: toHeaders(lines), key });

    if (vector.valid) {
      expect(unwrap()).toEqual(JSON.parse(payload));
    } else {
      expect(unwrap).toThrow(WebhookVerificationError);
    }
  });
});

test('unwrap with a signature that is split at its comma', () => {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const headers = {
    'webhook-id': 'msg_1',
    'webhook-timestamp': timestamp,
    'webhook-signature': sign(timestamp, vectors.payload).split(','),
  };
  expect(client.webhooks.unwrap(vectors.payload, { headers, key })).toEqual(JSON.parse(vectors.payload));
});

describe('the error of unwrap', () => {
  const unwrapError = (headers: any, key: string): any => {
    try {
      return client.webhooks.unwrap(vectors.payload, { headers, key });
    } catch (err) {
      return err;
    }
  };

  test('is also an error of standardwebhooks when the webhook is not valid', () => {
    const err = unwrapError({}, key);
    expect(err).toBeInstanceOf(WebhookVerificationError);
    expect(err).toBeInstanceOf(StandardWebhooksError);
    expect(err.name).toEqual('WebhookVerificationError');
    expect(err.message).toEqual('Missing required headers');
    expect(err.cause).toBeInstanceOf(StandardWebhooksError);
  });

  test('is the same class when there are no headers', () => {
    expect(unwrapError(undefined, key)).toBeInstanceOf(WebhookVerificationError);
  });

  test('is another class when the key is not valid', () => {
    const err = unwrapError({}, '');
    expect(err).toBeInstanceOf(Error);
    expect(err).not.toBeInstanceOf(WebhookVerificationError);
  });
});
