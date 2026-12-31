// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import DodoPayments from 'dodopayments';

const client = new DodoPayments({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource payments', () => {
  test('list', async () => {
    const responsePromise = client.payments.list();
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
      client.payments.list(
        {
          billing_country: ['AF'],
          brand_id: 'brand_id',
          card_network: ['string'],
          created_at_gte: '2019-12-27T18:11:19.117Z',
          created_at_lte: '2019-12-27T18:11:19.117Z',
          currency: 'AED',
          customer_id: 'customer_id',
          has_dispute: true,
          has_refund: true,
          page_number: 0,
          page_size: 0,
          payment_method_type: ['string'],
          product_id: 'product_id',
          q: 'q',
          sort_by: 'created_at',
          sort_order: 'asc',
          status: 'succeeded',
          statuses: ['succeeded'],
          subscription_id: 'subscription_id',
          total_amount_gte: 0,
          total_amount_lte: 0,
          upsell: true,
          upsell_journey_id: 'upsell_journey_id',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('create: only required params', async () => {
    const responsePromise = client.payments.create({
      billing: { country: 'AF' },
      customer: { customer_id: 'customer_id' },
      product_cart: [{ product_id: 'product_id', quantity: 0 }],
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
    const response = await client.payments.create({
      billing: {
        country: 'AF',
        city: 'city',
        state: 'state',
        street: 'street',
        zipcode: 'zipcode',
      },
      customer: { customer_id: 'customer_id' },
      product_cart: [
        {
          product_id: 'product_id',
          quantity: 0,
          addons: [{ addon_id: 'addon_id', quantity: 0 }],
          amount: 0,
        },
      ],
      adaptive_currency_fees_inclusive: true,
      allow_upsell: true,
      allowed_payment_method_types: ['ach'],
      billing_currency: 'AED',
      customer_business_name: 'customer_business_name',
      discount_code: 'discount_code',
      discount_codes: ['string'],
      force_3ds: true,
      metadata: { foo: 'string' },
      payment_link: true,
      payment_method_id: 'payment_method_id',
      redirect_immediately: true,
      require_phone_number: true,
      return_url: 'return_url',
      short_link: true,
      show_saved_payment_methods: true,
      tax_id: 'tax_id',
    });
  });

  test('retrieve', async () => {
    const responsePromise = client.payments.retrieve('pay_gr4RizvMOXFJ6xca3y2tU');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveLineItems', async () => {
    const responsePromise = client.payments.retrieveLineItems('pay_gr4RizvMOXFJ6xca3y2tU');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveLineItems: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.payments.retrieveLineItems(
        'pay_gr4RizvMOXFJ6xca3y2tU',
        { currency: 'AED' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('retry', async () => {
    const responsePromise = client.payments.retry('payment_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('cancel', async () => {
    const responsePromise = client.payments.cancel('payment_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveRetryState', async () => {
    const responsePromise = client.payments.retrieveRetryState('payment_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
