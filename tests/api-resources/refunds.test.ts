// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import DodoPayments from 'dodopayments';

const client = new DodoPayments({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource refunds', () => {
  test('list', async () => {
    const responsePromise = client.refunds.list();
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
      client.refunds.list(
        {
          amount_gte: 0,
          amount_lte: 0,
          billing_country: ['AF'],
          created_at_gte: '2019-12-27T18:11:19.117Z',
          created_at_lte: '2019-12-27T18:11:19.117Z',
          currency: 'AED',
          customer_id: 'customer_id',
          page_number: 0,
          page_size: 0,
          q: 'q',
          sort_by: 'created_at',
          sort_order: 'asc',
          status: 'succeeded',
          statuses: ['succeeded'],
          subscription_id: 'subscription_id',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('create: only required params', async () => {
    const responsePromise = client.refunds.create({ payment_id: 'payment_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.refunds.create({
      payment_id: 'payment_id',
      currency: 'AED',
      items: [
        {
          item_id: 'item_id',
          amount: 0,
          tax_inclusive: true,
        },
      ],
      metadata: { foo: 'string' },
      reason: 'reason',
    });
  });

  test('retrieve', async () => {
    const responsePromise = client.refunds.retrieve('ref_F0gZetLvTxxBrMU2CZcmy');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
