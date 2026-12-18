// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import DodoPayments from 'dodopayments';

const client = new DodoPayments({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource grants', () => {
  test('list', async () => {
    const responsePromise = client.entitlements.grants.list('ent_jt7jcvI79Xh8eehqgWdcm');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.entitlements.grants.list(
        'ent_jt7jcvI79Xh8eehqgWdcm',
        {
          customer_id: 'customer_id',
          external_license_id: 'external_license_id',
          page_number: 0,
          page_size: 0,
          status: 'Pending',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('create: only required params', async () => {
    const responsePromise = client.entitlements.grants.create('ent_jt7jcvI79Xh8eehqgWdcm', {
      customer_id: 'customer_id',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.entitlements.grants.create('ent_jt7jcvI79Xh8eehqgWdcm', {
      customer_id: 'customer_id',
      subscription_id: 'subscription_id',
    });
  });

  test('update: only required params', async () => {
    const responsePromise = client.entitlements.grants.update('entg_w0ZCJZgNXuNDdMVzvja6p', {
      id: 'ent_jt7jcvI79Xh8eehqgWdcm',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: required and optional params', async () => {
    const response = await client.entitlements.grants.update('entg_w0ZCJZgNXuNDdMVzvja6p', {
      id: 'ent_jt7jcvI79Xh8eehqgWdcm',
      license_key: { external_license_id: 'external_license_id' },
      subscription_id: 'subscription_id',
    });
  });

  test('revoke: only required params', async () => {
    const responsePromise = client.entitlements.grants.revoke('entg_w0ZCJZgNXuNDdMVzvja6p', {
      id: 'ent_jt7jcvI79Xh8eehqgWdcm',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('revoke: required and optional params', async () => {
    const response = await client.entitlements.grants.revoke('entg_w0ZCJZgNXuNDdMVzvja6p', {
      id: 'ent_jt7jcvI79Xh8eehqgWdcm',
    });
  });

  test('listAll', async () => {
    const responsePromise = client.entitlements.grants.listAll();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listAll: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.entitlements.grants.listAll(
        {
          external_license_id: 'external_license_id',
          page_number: 0,
          page_size: 0,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('fulfillLicenseKey: only required params', async () => {
    const responsePromise = client.entitlements.grants.fulfillLicenseKey('entg_w0ZCJZgNXuNDdMVzvja6p', {
      key: 'key',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('fulfillLicenseKey: required and optional params', async () => {
    const response = await client.entitlements.grants.fulfillLicenseKey('entg_w0ZCJZgNXuNDdMVzvja6p', {
      key: 'key',
      activations_limit: 0,
      expires_at: '2019-12-27T18:11:19.117Z',
    });
  });
});
