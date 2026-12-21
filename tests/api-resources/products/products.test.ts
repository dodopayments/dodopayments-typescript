// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import DodoPayments from 'dodopayments';

const client = new DodoPayments({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource products', () => {
  test('list', async () => {
    const responsePromise = client.products.list();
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
      client.products.list(
        {
          archived: true,
          brand_id: 'brand_id',
          locale: 'locale',
          page_number: 0,
          page_size: 0,
          recurring: true,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('create: only required params', async () => {
    const responsePromise = client.products.create({
      name: 'name',
      price: {
        currency: 'AED',
        price: 0,
        type: 'one_time_price',
      },
      tax_category: 'digital_products',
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
    const response = await client.products.create({
      name: 'name',
      price: {
        currency: 'AED',
        price: 0,
        type: 'one_time_price',
        discount: 0,
        discount_bps: 0,
        pay_what_you_want: true,
        purchasing_power_parity: true,
        suggested_price: 0,
        tax_inclusive: true,
      },
      tax_category: 'digital_products',
      addons: ['string'],
      brand_id: 'brand_id',
      credit_entitlements: [
        {
          credit_entitlement_id: 'credit_entitlement_id',
          credits_amount: 'credits_amount',
          auto_top_up: {
            enabled: true,
            credits: 'credits',
            max_refills_per_period: 0,
            threshold: 'threshold',
          },
          currency: 'AED',
          expires_after_days: 0,
          expires_at_renewal: true,
          low_balance_threshold_percent: 0,
          max_rollover_count: 0,
          overage_behavior: 'forgive_at_reset',
          overage_enabled: true,
          overage_limit: 'overage_limit',
          price_per_unit: 'price_per_unit',
          proration_behavior: 'prorate',
          rollover_enabled: true,
          rollover_percentage: 0,
          rollover_timeframe_count: 0,
          rollover_timeframe_interval: 'Day',
          trial_credits: 'trial_credits',
          trial_credits_expire_after_trial: true,
        },
      ],
      description: 'description',
      digital_product_delivery: { external_url: 'external_url', instructions: 'instructions' },
      entitlements: [{ entitlement_id: 'entitlement_id' }],
      license_key_activation_message: 'license_key_activation_message',
      license_key_activations_limit: 0,
      license_key_duration: { count: 0, interval: 'Day' },
      license_key_enabled: true,
      metadata: { foo: 'string' },
      pricing_mode: 'by_currency',
      receipt_note: 'receipt_note',
    });
  });

  test('retrieve', async () => {
    const responsePromise = client.products.retrieve('pdt_R8AWMPiV8RyJElcCKvAID');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieve: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.products.retrieve(
        'pdt_R8AWMPiV8RyJElcCKvAID',
        { locale: 'locale' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('update', async () => {
    const responsePromise = client.products.update('pdt_R8AWMPiV8RyJElcCKvAID', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('archive', async () => {
    const responsePromise = client.products.archive('pdt_R8AWMPiV8RyJElcCKvAID');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('unarchive', async () => {
    const responsePromise = client.products.unarchive('pdt_R8AWMPiV8RyJElcCKvAID');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateFiles: only required params', async () => {
    const responsePromise = client.products.updateFiles('pdt_R8AWMPiV8RyJElcCKvAID', {
      file_name: 'file_name',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateFiles: required and optional params', async () => {
    const response = await client.products.updateFiles('pdt_R8AWMPiV8RyJElcCKvAID', {
      file_name: 'file_name',
    });
  });
});
