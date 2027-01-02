// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIPromise } from 'dodopayments/core/api-promise';

import util from 'node:util';
import DodoPayments from 'dodopayments';
import { APIConnectionTimeoutError, APIUserAbortError } from 'dodopayments';
import { getEventListeners } from 'node:events';
const defaultFetch = fetch;

describe('instantiate client', () => {
  const env = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...env };
  });

  afterEach(() => {
    process.env = env;
  });

  describe('defaultHeaders', () => {
    const client = new DodoPayments({
      baseURL: 'http://localhost:5000/',
      defaultHeaders: { 'X-My-Default-Header': '2' },
      bearerToken: 'My Bearer Token',
    });

    test('they are used in the request', async () => {
      const { req } = await client.buildRequest({ path: '/foo', method: 'post' });
      expect(req.headers.get('x-my-default-header')).toEqual('2');
    });

    test('can ignore `undefined` and leave the default', async () => {
      const { req } = await client.buildRequest({
        path: '/foo',
        method: 'post',
        headers: { 'X-My-Default-Header': undefined },
      });
      expect(req.headers.get('x-my-default-header')).toEqual('2');
    });

    test('can be removed with `null`', async () => {
      const { req } = await client.buildRequest({
        path: '/foo',
        method: 'post',
        headers: { 'X-My-Default-Header': null },
      });
      expect(req.headers.has('x-my-default-header')).toBe(false);
    });
  });
  describe('logging', () => {
    const env = process.env;

    beforeEach(() => {
      process.env = { ...env };
      process.env['DODO_PAYMENTS_LOG'] = undefined;
    });

    afterEach(() => {
      process.env = env;
    });

    const forceAPIResponseForClient = async (client: DodoPayments) => {
      await new APIPromise(
        client,
        Promise.resolve({
          response: new Response(),
          controller: new AbortController(),
          requestLogID: 'log_000000',
          retryOfRequestLogID: undefined,
          startTime: Date.now(),
          options: {
            method: 'get',
            path: '/',
          },
        }),
      );
    };

    test('debug logs when log level is debug', async () => {
      const debugMock = jest.fn();
      const logger = {
        debug: debugMock,
        info: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
      };

      const client = new DodoPayments({
        logger: logger,
        logLevel: 'debug',
        bearerToken: 'My Bearer Token',
      });

      await forceAPIResponseForClient(client);
      expect(debugMock).toHaveBeenCalled();
    });

    test('default logLevel is warn', async () => {
      const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
      expect(client.logLevel).toBe('warn');
    });

    test('debug logs are skipped when log level is info', async () => {
      const debugMock = jest.fn();
      const logger = {
        debug: debugMock,
        info: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
      };

      const client = new DodoPayments({
        logger: logger,
        logLevel: 'info',
        bearerToken: 'My Bearer Token',
      });

      await forceAPIResponseForClient(client);
      expect(debugMock).not.toHaveBeenCalled();
    });

    test('debug logs happen with debug env var', async () => {
      const debugMock = jest.fn();
      const logger = {
        debug: debugMock,
        info: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
      };

      process.env['DODO_PAYMENTS_LOG'] = 'debug';
      const client = new DodoPayments({ logger: logger, bearerToken: 'My Bearer Token' });
      expect(client.logLevel).toBe('debug');

      await forceAPIResponseForClient(client);
      expect(debugMock).toHaveBeenCalled();
    });

    test('warn when env var level is invalid', async () => {
      const warnMock = jest.fn();
      const logger = {
        debug: jest.fn(),
        info: jest.fn(),
        warn: warnMock,
        error: jest.fn(),
      };

      process.env['DODO_PAYMENTS_LOG'] = 'not a log level';
      const client = new DodoPayments({ logger: logger, bearerToken: 'My Bearer Token' });
      expect(client.logLevel).toBe('warn');
      expect(warnMock).toHaveBeenCalledWith(
        'process.env[\'DODO_PAYMENTS_LOG\'] was set to "not a log level", expected one of ["off","error","warn","info","debug"]',
      );
    });

    test('client log level overrides env var', async () => {
      const debugMock = jest.fn();
      const logger = {
        debug: debugMock,
        info: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
      };

      process.env['DODO_PAYMENTS_LOG'] = 'debug';
      const client = new DodoPayments({
        logger: logger,
        logLevel: 'off',
        bearerToken: 'My Bearer Token',
      });

      await forceAPIResponseForClient(client);
      expect(debugMock).not.toHaveBeenCalled();
    });

    test('no warning logged for invalid env var level + valid client level', async () => {
      const warnMock = jest.fn();
      const logger = {
        debug: jest.fn(),
        info: jest.fn(),
        warn: warnMock,
        error: jest.fn(),
      };

      process.env['DODO_PAYMENTS_LOG'] = 'not a log level';
      const client = new DodoPayments({
        logger: logger,
        logLevel: 'debug',
        bearerToken: 'My Bearer Token',
      });
      expect(client.logLevel).toBe('debug');
      expect(warnMock).not.toHaveBeenCalled();
    });
  });

  describe('defaultQuery', () => {
    test('with null query params given', () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/',
        defaultQuery: { apiVersion: 'foo' },
        bearerToken: 'My Bearer Token',
      });
      expect(client.buildURL('/foo', null)).toEqual('http://localhost:5000/foo?apiVersion=foo');
    });

    test('multiple default query params', () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/',
        defaultQuery: { apiVersion: 'foo', hello: 'world' },
        bearerToken: 'My Bearer Token',
      });
      expect(client.buildURL('/foo', null)).toEqual('http://localhost:5000/foo?apiVersion=foo&hello=world');
    });

    test('overriding with `undefined`', () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/',
        defaultQuery: { hello: 'world' },
        bearerToken: 'My Bearer Token',
      });
      expect(client.buildURL('/foo', { hello: undefined })).toEqual('http://localhost:5000/foo');
    });
  });

  test('custom fetch', async () => {
    const client = new DodoPayments({
      baseURL: 'http://localhost:5000/',
      bearerToken: 'My Bearer Token',
      fetch: (url) => {
        return Promise.resolve(
          new Response(JSON.stringify({ url, custom: true }), {
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      },
    });

    const response = await client.get('/foo');
    expect(response).toEqual({ url: 'http://localhost:5000/foo', custom: true });
  });

  test('explicit global fetch', async () => {
    // make sure the global fetch type is assignable to our Fetch type
    const client = new DodoPayments({
      baseURL: 'http://localhost:5000/',
      bearerToken: 'My Bearer Token',
      fetch: defaultFetch,
    });
  });

  test('custom signal', async () => {
    const client = new DodoPayments({
      baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
      bearerToken: 'My Bearer Token',
      fetch: (...args) => {
        return new Promise((resolve, reject) =>
          setTimeout(
            () =>
              defaultFetch(...args)
                .then(resolve)
                .catch(reject),
            300,
          ),
        );
      },
    });

    const controller = new AbortController();
    setTimeout(() => controller.abort(), 200);

    const spy = jest.spyOn(client, 'request');

    await expect(client.get('/foo', { signal: controller.signal })).rejects.toThrow(APIUserAbortError);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  test('normalized method', async () => {
    let capturedRequest: RequestInit | undefined;
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      capturedRequest = init;
      return new Response(JSON.stringify({}), { headers: { 'Content-Type': 'application/json' } });
    };

    const client = new DodoPayments({
      baseURL: 'http://localhost:5000/',
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
    });

    await client.patch('/foo');
    expect(capturedRequest?.method).toEqual('PATCH');
  });

  describe('baseUrl', () => {
    test('trailing slash', () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/custom/path/',
        bearerToken: 'My Bearer Token',
      });
      expect(client.buildURL('/foo', null)).toEqual('http://localhost:5000/custom/path/foo');
    });

    test('no trailing slash', () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/custom/path',
        bearerToken: 'My Bearer Token',
      });
      expect(client.buildURL('/foo', null)).toEqual('http://localhost:5000/custom/path/foo');
    });

    afterEach(() => {
      process.env['DODO_PAYMENTS_BASE_URL'] = undefined;
    });

    test('explicit option', () => {
      const client = new DodoPayments({ baseURL: 'https://example.com', bearerToken: 'My Bearer Token' });
      expect(client.baseURL).toEqual('https://example.com');
    });

    test('env variable', () => {
      process.env['DODO_PAYMENTS_BASE_URL'] = 'https://example.com/from_env';
      const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
      expect(client.baseURL).toEqual('https://example.com/from_env');
    });

    test('empty env variable', () => {
      process.env['DODO_PAYMENTS_BASE_URL'] = ''; // empty
      const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
      expect(client.baseURL).toEqual('https://live.dodopayments.com');
    });

    test('blank env variable', () => {
      process.env['DODO_PAYMENTS_BASE_URL'] = '  '; // blank
      const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
      expect(client.baseURL).toEqual('https://live.dodopayments.com');
    });

    test('env variable with environment', () => {
      process.env['DODO_PAYMENTS_BASE_URL'] = 'https://example.com/from_env';

      expect(
        () => new DodoPayments({ bearerToken: 'My Bearer Token', environment: 'live_mode' }),
      ).toThrowErrorMatchingInlineSnapshot(
        `"Ambiguous URL; The \`baseURL\` option (or DODO_PAYMENTS_BASE_URL env var) and the \`environment\` option are given. If you want to use the environment you must pass baseURL: null"`,
      );

      const client = new DodoPayments({
        bearerToken: 'My Bearer Token',
        baseURL: null,
        environment: 'live_mode',
      });
      expect(client.baseURL).toEqual('https://live.dodopayments.com');
    });

    test('in request options', () => {
      const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
      expect(client.buildURL('/foo', null, 'http://localhost:5000/option')).toEqual(
        'http://localhost:5000/option/foo',
      );
    });

    test('in request options overridden by client options', () => {
      const client = new DodoPayments({
        bearerToken: 'My Bearer Token',
        baseURL: 'http://localhost:5000/client',
      });
      expect(client.buildURL('/foo', null, 'http://localhost:5000/option')).toEqual(
        'http://localhost:5000/client/foo',
      );
    });

    test('in request options overridden by env variable', () => {
      process.env['DODO_PAYMENTS_BASE_URL'] = 'http://localhost:5000/env';
      const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
      expect(client.buildURL('/foo', null, 'http://localhost:5000/option')).toEqual(
        'http://localhost:5000/env/foo',
      );
    });
  });

  test('maxRetries option is correctly set', () => {
    const client = new DodoPayments({ maxRetries: 4, bearerToken: 'My Bearer Token' });
    expect(client.maxRetries).toEqual(4);

    // default
    const client2 = new DodoPayments({ bearerToken: 'My Bearer Token' });
    expect(client2.maxRetries).toEqual(2);
  });

  describe('withOptions', () => {
    test('creates a new client with overridden options', async () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/',
        maxRetries: 3,
        bearerToken: 'My Bearer Token',
      });

      const newClient = client.withOptions({
        maxRetries: 5,
        baseURL: 'http://localhost:5001/',
      });

      // Verify the new client has updated options
      expect(newClient.maxRetries).toEqual(5);
      expect(newClient.baseURL).toEqual('http://localhost:5001/');

      // Verify the original client is unchanged
      expect(client.maxRetries).toEqual(3);
      expect(client.baseURL).toEqual('http://localhost:5000/');

      // Verify it's a different instance
      expect(newClient).not.toBe(client);
      expect(newClient.constructor).toBe(client.constructor);
    });

    test('inherits options from the parent client', async () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/',
        defaultHeaders: { 'X-Test-Header': 'test-value' },
        defaultQuery: { 'test-param': 'test-value' },
        bearerToken: 'My Bearer Token',
      });

      const newClient = client.withOptions({
        baseURL: 'http://localhost:5001/',
      });

      // Test inherited options remain the same
      expect(newClient.buildURL('/foo', null)).toEqual('http://localhost:5001/foo?test-param=test-value');

      const { req } = await newClient.buildRequest({ path: '/foo', method: 'get' });
      expect(req.headers.get('x-test-header')).toEqual('test-value');
    });

    test('respects runtime property changes when creating new client', () => {
      const client = new DodoPayments({
        baseURL: 'http://localhost:5000/',
        timeout: 1000,
        bearerToken: 'My Bearer Token',
      });

      // Modify the client properties directly after creation
      client.baseURL = 'http://localhost:6000/';
      client.timeout = 2000;

      // Create a new client with withOptions
      const newClient = client.withOptions({
        maxRetries: 10,
      });

      // Verify the new client uses the updated properties, not the original ones
      expect(newClient.baseURL).toEqual('http://localhost:6000/');
      expect(newClient.timeout).toEqual(2000);
      expect(newClient.maxRetries).toEqual(10);

      // Original client should still have its modified properties
      expect(client.baseURL).toEqual('http://localhost:6000/');
      expect(client.timeout).toEqual(2000);
      expect(client.maxRetries).not.toEqual(10);

      // Verify URL building uses the updated baseURL
      expect(newClient.buildURL('/bar', null)).toEqual('http://localhost:6000/bar');
    });
  });

  test('with environment variable arguments', () => {
    // set options via env var
    process.env['DODO_PAYMENTS_API_KEY'] = 'My Bearer Token';
    const client = new DodoPayments();
    expect(client.bearerToken).toBe('My Bearer Token');
  });

  test('with overridden environment variable arguments', () => {
    // set options via env var
    process.env['DODO_PAYMENTS_API_KEY'] = 'another My Bearer Token';
    const client = new DodoPayments({ bearerToken: 'My Bearer Token' });
    expect(client.bearerToken).toBe('My Bearer Token');
  });
});

describe('idempotency', () => {
  test('key can be set per-request', async () => {
    const client = new DodoPayments({
      baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
      bearerToken: 'My Bearer Token',
    });
    await client.checkoutSessions.create(
      { product_cart: [{ product_id: 'product_id', quantity: 0 }] },
      { idempotencyKey: 'my-idempotency-key' },
    );
  });

  test('each call has its own key, and its retries use the same key', async () => {
    const keys: (string | null)[] = [];
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      keys.push(new Headers(init.headers).get('X-Idempotency-Key'));
      return keys.length % 2 === 1 ?
          new Response(undefined, { status: 429, headers: { 'Retry-After-Ms': '1' } })
        : new Response('{}', { headers: { 'Content-Type': 'application/json' } });
    };
    const client = new DodoPayments({ bearerToken: 'My Bearer Token', fetch: testFetch });
    const options = { path: '/foo', method: 'post' as const };

    await client.request(options);
    await client.request(options);

    expect(keys[0]).toBeTruthy();
    expect(keys[1]).toEqual(keys[0]);
    expect(keys[2]).toBeTruthy();
    expect(keys[2]).not.toEqual(keys[0]);
    expect(keys[3]).toEqual(keys[2]);
    expect(options).toEqual({ path: '/foo', method: 'post' });
  });

  test.each([
    { idempotencyKey: 'my-idempotency-key' },
    { headers: { 'X-Idempotency-Key': 'my-idempotency-key' } },
  ])('the key of the caller is used for each attempt: %j', async (options) => {
    const keys: (string | null)[] = [];
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      keys.push(new Headers(init.headers).get('X-Idempotency-Key'));
      return keys.length === 1 ?
          new Response(undefined, { status: 429, headers: { 'Retry-After-Ms': '1' } })
        : new Response('{}', { headers: { 'Content-Type': 'application/json' } });
    };
    const client = new DodoPayments({ bearerToken: 'My Bearer Token', fetch: testFetch });

    await client.post('/foo', options);

    expect(keys).toEqual(['my-idempotency-key', 'my-idempotency-key']);
  });
});

describe('request building', () => {
  const client = new DodoPayments({ bearerToken: 'My Bearer Token' });

  describe('custom headers', () => {
    test('handles undefined', async () => {
      const { req } = await client.buildRequest({
        path: '/foo',
        method: 'post',
        body: { value: 'hello' },
        headers: { 'X-Foo': 'baz', 'x-foo': 'bar', 'x-Foo': undefined, 'x-baz': 'bam', 'X-Baz': null },
      });
      expect(req.headers.get('x-foo')).toEqual('bar');
      expect(req.headers.get('x-Foo')).toEqual('bar');
      expect(req.headers.get('X-Foo')).toEqual('bar');
      expect(req.headers.get('x-baz')).toEqual(null);
    });
  });
});

describe('default encoder', () => {
  const client = new DodoPayments({ bearerToken: 'My Bearer Token' });

  class Serializable {
    toJSON() {
      return { $type: 'Serializable' };
    }
  }
  class Collection<T> {
    #things: T[];
    constructor(things: T[]) {
      this.#things = Array.from(things);
    }
    toJSON() {
      return Array.from(this.#things);
    }
    [Symbol.iterator]() {
      return this.#things[Symbol.iterator];
    }
  }
  for (const jsonValue of [
    false,
    0,
    '',
    {},
    [],
    { __proto__: null },
    new Serializable(),
    new Collection(['item']),
  ]) {
    test(`serializes ${util.inspect(jsonValue)} as json`, async () => {
      const { req } = await client.buildRequest({
        path: '/foo',
        method: 'post',
        body: jsonValue,
      });
      expect(req.headers).toBeInstanceOf(Headers);
      expect(req.headers.get('content-type')).toEqual('application/json');
      expect(req.body).toBe(JSON.stringify(jsonValue));
    });
  }

  test('preserves an empty string with an explicit content type', async () => {
    const { req } = await client.buildRequest({
      path: '/foo',
      method: 'post',
      headers: { 'content-type': 'text/plain' },
      body: '',
    });
    expect(req.body).toBe('');
  });

  const encoder = new TextEncoder();
  const asyncIterable = (async function* () {
    yield encoder.encode('a\n');
    yield encoder.encode('b\n');
    yield encoder.encode('c\n');
  })();
  for (const streamValue of [
    [encoder.encode('a\nb\nc\n')][Symbol.iterator](),
    new Response('a\nb\nc\n').body,
    asyncIterable,
  ]) {
    test(`converts ${util.inspect(streamValue)} to ReadableStream`, async () => {
      const { req } = await client.buildRequest({
        path: '/foo',
        method: 'post',
        body: streamValue,
      });
      expect(req.headers).toBeInstanceOf(Headers);
      expect(req.headers.get('content-type')).toEqual(null);
      expect(req.body).toBeInstanceOf(ReadableStream);
      expect(await new Response(req.body).text()).toBe('a\nb\nc\n');
    });
  }

  test(`can set content-type for ReadableStream`, async () => {
    const { req } = await client.buildRequest({
      path: '/foo',
      method: 'post',
      body: new Response('a\nb\nc\n').body,
      headers: { 'Content-Type': 'text/plain' },
    });
    expect(req.headers).toBeInstanceOf(Headers);
    expect(req.headers.get('content-type')).toEqual('text/plain');
    expect(req.body).toBeInstanceOf(ReadableStream);
    expect(await new Response(req.body).text()).toBe('a\nb\nc\n');
  });
});

describe('retries', () => {
  test('retry on timeout', async () => {
    let count = 0;
    const testFetch = async (
      url: string | URL | Request,
      { signal }: RequestInit = {},
    ): Promise<Response> => {
      if (count++ === 0) {
        return new Promise((resolve, reject) =>
          signal?.addEventListener('abort', () => reject(new Error('timed out'))),
        );
      }
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };

    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      timeout: 10,
      fetch: testFetch,
    });

    expect(await client.request({ path: '/foo', method: 'get' })).toEqual({ a: 1 });
    expect(count).toEqual(2);
    expect(
      await client
        .request({ path: '/foo', method: 'get' })
        .asResponse()
        .then((r) => r.text()),
    ).toEqual(JSON.stringify({ a: 1 }));
    expect(count).toEqual(3);
  });

  test('retry count header', async () => {
    let count = 0;
    let capturedRequest: RequestInit | undefined;
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      count++;
      if (count <= 2) {
        return new Response(undefined, {
          status: 429,
          headers: {
            'Retry-After': '0.1',
          },
        });
      }
      capturedRequest = init;
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };

    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      maxRetries: 4,
    });

    expect(await client.request({ path: '/foo', method: 'get' })).toEqual({ a: 1 });

    expect((capturedRequest!.headers as Headers).get('x-stainless-retry-count')).toEqual('2');
    expect(count).toEqual(3);
  });

  test('omit retry count header', async () => {
    let count = 0;
    let capturedRequest: RequestInit | undefined;
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      count++;
      if (count <= 2) {
        return new Response(undefined, {
          status: 429,
          headers: {
            'Retry-After': '0.1',
          },
        });
      }
      capturedRequest = init;
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      maxRetries: 4,
    });

    expect(
      await client.request({
        path: '/foo',
        method: 'get',
        headers: { 'X-Stainless-Retry-Count': null },
      }),
    ).toEqual({ a: 1 });

    expect((capturedRequest!.headers as Headers).has('x-stainless-retry-count')).toBe(false);
  });

  test('omit retry count header by default', async () => {
    let count = 0;
    let capturedRequest: RequestInit | undefined;
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      count++;
      if (count <= 2) {
        return new Response(undefined, {
          status: 429,
          headers: {
            'Retry-After': '0.1',
          },
        });
      }
      capturedRequest = init;
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      maxRetries: 4,
      defaultHeaders: { 'X-Stainless-Retry-Count': null },
    });

    expect(
      await client.request({
        path: '/foo',
        method: 'get',
      }),
    ).toEqual({ a: 1 });

    expect(capturedRequest!.headers as Headers).not.toHaveProperty('x-stainless-retry-count');
  });

  test('overwrite retry count header', async () => {
    let count = 0;
    let capturedRequest: RequestInit | undefined;
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      count++;
      if (count <= 2) {
        return new Response(undefined, {
          status: 429,
          headers: {
            'Retry-After': '0.1',
          },
        });
      }
      capturedRequest = init;
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      maxRetries: 4,
    });

    expect(
      await client.request({
        path: '/foo',
        method: 'get',
        headers: { 'X-Stainless-Retry-Count': '42' },
      }),
    ).toEqual({ a: 1 });

    expect((capturedRequest!.headers as Headers).get('x-stainless-retry-count')).toEqual('42');
  });

  test('retry on 429 with retry-after', async () => {
    let count = 0;
    const testFetch = async (
      url: string | URL | Request,
      { signal }: RequestInit = {},
    ): Promise<Response> => {
      if (count++ === 0) {
        return new Response(undefined, {
          status: 429,
          headers: {
            'Retry-After': '0.1',
          },
        });
      }
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };

    const client = new DodoPayments({ bearerToken: 'My Bearer Token', fetch: testFetch });

    expect(await client.request({ path: '/foo', method: 'get' })).toEqual({ a: 1 });
    expect(count).toEqual(2);
    expect(
      await client
        .request({ path: '/foo', method: 'get' })
        .asResponse()
        .then((r) => r.text()),
    ).toEqual(JSON.stringify({ a: 1 }));
    expect(count).toEqual(3);
  });

  test('retry on 429 with retry-after-ms', async () => {
    let count = 0;
    const testFetch = async (
      url: string | URL | Request,
      { signal }: RequestInit = {},
    ): Promise<Response> => {
      if (count++ === 0) {
        return new Response(undefined, {
          status: 429,
          headers: {
            'Retry-After-Ms': '10',
          },
        });
      }
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };

    const client = new DodoPayments({ bearerToken: 'My Bearer Token', fetch: testFetch });

    expect(await client.request({ path: '/foo', method: 'get' })).toEqual({ a: 1 });
    expect(count).toEqual(2);
    expect(
      await client
        .request({ path: '/foo', method: 'get' })
        .asResponse()
        .then((r) => r.text()),
    ).toEqual(JSON.stringify({ a: 1 }));
    expect(count).toEqual(3);
  });

  test.each<[string, Record<string, string>]>([
    ['negative', { 'Retry-After': '-1' }],
    ['too long', { 'Retry-After': '61' }],
    ['too long in milliseconds', { 'Retry-After-Ms': '60001' }],
    ['unreadable', { 'Retry-After': '1 hour' }],
    ['past', { 'Retry-After': new Date(Date.now() - 60_000).toUTCString() }],
    ['distant', { 'Retry-After': new Date(Date.now() + 3_600_000).toUTCString() }],
  ])('the normal back-off replaces a retry-after value that is %s', async (_, headers) => {
    let count = 0;
    const testFetch = async (): Promise<Response> => {
      if (count++ === 0) {
        return new Response(undefined, { status: 429, headers });
      }
      return new Response(JSON.stringify({ a: 1 }), { headers: { 'Content-Type': 'application/json' } });
    };

    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      maxRetries: 1,
    });
    const backOff = jest.spyOn(client as any, 'calculateDefaultRetryTimeoutMillis').mockReturnValue(1);

    expect(await client.get('/foo')).toEqual({ a: 1 });
    expect(count).toEqual(2);
    expect(backOff).toHaveBeenCalledTimes(1);
  });

  test.each([
    ['seconds', () => '30'],
    ['a date', () => new Date(Date.now() + 30_000).toUTCString()],
  ])('an abort ends the wait for a retry-after value in %s', async (_, retryAfter) => {
    let count = 0;
    const controller = new AbortController();
    const testFetch = async (): Promise<Response> => {
      count++;
      setTimeout(() => controller.abort(), 10);
      return new Response(undefined, { status: 429, headers: { 'Retry-After': retryAfter() } });
    };

    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      maxRetries: 1,
    });
    const backOff = jest.spyOn(client as any, 'calculateDefaultRetryTimeoutMillis').mockReturnValue(1);

    await expect(client.get('/foo', { signal: controller.signal })).rejects.toThrow(APIUserAbortError);
    expect(count).toEqual(1);
    expect(backOff).not.toHaveBeenCalled();
  });
});

test('the name of an API error is the name of its class', () => {
  const errors = [400, 401, 403, 404, 409, 418, 422, 429, 500].map((status) =>
    DodoPayments.APIError.generate(status, undefined, undefined, new Headers()),
  );
  errors.push(
    new DodoPayments.APIConnectionError({}),
    new DodoPayments.APIConnectionTimeoutError(),
    new DodoPayments.APIUserAbortError(),
  );
  expect(errors.map((err) => err.name)).toEqual([
    'BadRequestError',
    'AuthenticationError',
    'PermissionDeniedError',
    'NotFoundError',
    'ConflictError',
    'APIError',
    'UnprocessableEntityError',
    'RateLimitError',
    'InternalServerError',
    'APIConnectionError',
    'APIConnectionTimeoutError',
    'APIUserAbortError',
  ]);
  expect(String(errors[0])).toBe('BadRequestError: 400 status code (no body)');
  expect(Object.keys(errors[0]!)).not.toContain('name');
});

describe('the code of an API error', () => {
  const getError = async (response: Response): Promise<any> => {
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: async () => response,
      maxRetries: 0,
    });
    return client.get('/foo').then(
      () => undefined,
      (err) => err,
    );
  };

  test('is the code in the body', async () => {
    const body = { code: 'NOT_FOUND', message: 'Item not found' };
    const err = await getError(Response.json(body, { status: 404 }));
    expect(err).toBeInstanceOf(DodoPayments.NotFoundError);
    expect(err.code).toBe('NOT_FOUND');
    expect(err.error).toEqual(body);
  });

  test.each([
    ['has no code', '{"error":"Unauthorized"}'],
    ['has a code that is not a string', '{"code":404,"message":"Item not found"}'],
    ['is an array', '["NOT_FOUND"]'],
    ['is a string', '"NOT_FOUND"'],
    ['is null', 'null'],
    ['is not JSON', 'Not found'],
    ['is empty', ''],
  ])('is undefined when the body %s', async (_, body) => {
    const err = await getError(
      new Response(body, { status: 404, headers: { 'Content-Type': 'application/json' } }),
    );
    expect(err).toBeInstanceOf(DodoPayments.NotFoundError);
    expect(err).toHaveProperty('code', undefined);
  });

  test('is undefined when there is no response', async () => {
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: async () => Promise.reject(new Error('connection error')),
      maxRetries: 0,
    });
    const err = await client.get('/foo').then(
      () => undefined,
      (err) => err,
    );
    expect(err).toBeInstanceOf(DodoPayments.APIConnectionError);
    expect(err).toHaveProperty('code', undefined);
  });
});

describe('response body', () => {
  const json = { 'Content-Type': 'application/json' };

  /** A response with a body that does not end until the request is aborted. */
  const stalledResponse = (signal: AbortSignal, status = 200) =>
    new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('{"a":'));
          signal.addEventListener('abort', () => controller.error(signal.reason));
        },
      }),
      { status, headers: json },
    );

  test('the timeout covers the body', async () => {
    let signal: AbortSignal | undefined;
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      signal = init.signal!;
      return stalledResponse(signal);
    };
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      timeout: 10,
    });

    await expect(client.get('/foo')).rejects.toThrow(APIConnectionTimeoutError);
    expect(signal?.aborted).toBe(true);
  });

  test('the timeout covers the body of an error response', async () => {
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> =>
      stalledResponse(init.signal!, 400);
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      timeout: 10,
    });

    await expect(client.get('/foo')).rejects.toMatchObject({ status: 400 });
  });

  test('the timeout does not cover the body of a raw response', async () => {
    let signal: AbortSignal | undefined;
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
      signal = init.signal!;
      return stalledResponse(signal);
    };
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: testFetch,
      timeout: 10,
    });

    await client.get('/foo').asResponse();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(signal?.aborted).toBe(false);
  });

  test('an abort ends the read of the body', async () => {
    const testFetch = async (url: string | URL | Request, init: RequestInit = {}): Promise<Response> =>
      stalledResponse(init.signal!);
    const client = new DodoPayments({ bearerToken: 'My Bearer Token', fetch: testFetch });
    const controller = new AbortController();

    const request = client.get('/foo', { signal: controller.signal });
    const response = await request.asResponse();
    const parsed = expect(request).rejects.toThrow();
    controller.abort();

    await parsed;
    await expect(response.text()).rejects.toThrow();
  });

  test.each<[string, () => Response]>([
    ['JSON', () => new Response('{}', { headers: json })],
    ['text', () => new Response('text')],
    ['no content', () => new Response(null, { status: 204 })],
    ['an empty body', () => new Response('', { headers: { ...json, 'Content-Length': '0' } })],
    ['an error', () => new Response('{}', { status: 400, headers: json })],
    ['a retry', () => new Response(undefined, { status: 429, headers: { 'Retry-After-Ms': '1' } })],
    [
      'a connection error',
      () => {
        throw new Error('connection error');
      },
    ],
  ])('no abort listener stays after %s', async (_, respond) => {
    const client = new DodoPayments({
      bearerToken: 'My Bearer Token',
      fetch: async () => respond(),
      maxRetries: 1,
    });
    jest.spyOn(client as any, 'calculateDefaultRetryTimeoutMillis').mockReturnValue(1);
    const { signal } = new AbortController();

    await client.get('/foo', { signal }).catch(() => {});

    expect(getEventListeners(signal, 'abort')).toEqual([]);
  });
});
