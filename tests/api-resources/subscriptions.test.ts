// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import DodoPayments from 'dodopayments';

const client = new DodoPayments({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource subscriptions', () => {
  test('list', async () => {
    const responsePromise = client.subscriptions.list();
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
      client.subscriptions.list(
        {
          billing_country: ['AF'],
          brand_id: 'brand_id',
          cancel_at_next_billing_date: true,
          created_at_gte: '2019-12-27T18:11:19.117Z',
          created_at_lte: '2019-12-27T18:11:19.117Z',
          currency: 'AED',
          customer_id: 'customer_id',
          locale: 'locale',
          next_billing_date_gte: '2019-12-27T18:11:19.117Z',
          next_billing_date_lte: '2019-12-27T18:11:19.117Z',
          page_number: 0,
          page_size: 0,
          payment_frequency_interval: ['Day'],
          product_id: 'product_id',
          q: 'q',
          recurring_pre_tax_amount_gte: 0,
          recurring_pre_tax_amount_lte: 0,
          sort_by: 'created_at',
          sort_order: 'asc',
          status: 'pending',
          statuses: ['pending'],
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('create: only required params', async () => {
    const responsePromise = client.subscriptions.create({
      billing: { country: 'AF' },
      customer: { customer_id: 'customer_id' },
      product_id: 'product_id',
      quantity: 0,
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
    const response = await client.subscriptions.create({
      billing: {
        country: 'AF',
        city: 'city',
        state: 'state',
        street: 'street',
        zipcode: 'zipcode',
      },
      customer: { customer_id: 'customer_id' },
      product_id: 'product_id',
      quantity: 0,
      addons: [{ addon_id: 'addon_id', quantity: 0 }],
      allow_upsell: true,
      allowed_payment_method_types: ['ach'],
      billing_currency: 'AED',
      customer_business_name: 'customer_business_name',
      discount_code: 'discount_code',
      discount_codes: ['string'],
      force_3ds: true,
      mandate_min_amount_inr_paise: 0,
      metadata: { foo: 'string' },
      on_demand: {
        mandate_only: true,
        adaptive_currency_fees_inclusive: true,
        product_currency: 'AED',
        product_description: 'product_description',
        product_price: 0,
      },
      one_time_product_cart: [
        {
          product_id: 'product_id',
          quantity: 0,
          addons: [{ addon_id: 'addon_id', quantity: 0 }],
          amount: 0,
        },
      ],
      payment_link: true,
      payment_method_id: 'payment_method_id',
      redirect_immediately: true,
      require_phone_number: true,
      return_url: 'return_url',
      short_link: true,
      show_saved_payment_methods: true,
      tax_id: 'tax_id',
      trial_period_days: 0,
    });
  });

  test('retrieve', async () => {
    const responsePromise = client.subscriptions.retrieve('sub_Iuaq622bbmmfOGrVTqdXv');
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
      client.subscriptions.retrieve(
        'sub_Iuaq622bbmmfOGrVTqdXv',
        { locale: 'locale' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('update', async () => {
    const responsePromise = client.subscriptions.update('sub_Iuaq622bbmmfOGrVTqdXv', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('charge: only required params', async () => {
    const responsePromise = client.subscriptions.charge('sub_Iuaq622bbmmfOGrVTqdXv', { product_price: 0 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('charge: required and optional params', async () => {
    const response = await client.subscriptions.charge('sub_Iuaq622bbmmfOGrVTqdXv', {
      product_price: 0,
      adaptive_currency_fees_inclusive: true,
      customer_balance_config: { allow_customer_credits_purchase: true, allow_customer_credits_usage: true },
      metadata: { foo: 'string' },
      product_currency: 'AED',
      product_description: 'product_description',
    });
  });

  test('changePlan: only required params', async () => {
    const responsePromise = client.subscriptions.changePlan('sub_Iuaq622bbmmfOGrVTqdXv', {
      product_id: 'product_id',
      proration_billing_mode: 'prorated_immediately',
      quantity: 0,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('changePlan: required and optional params', async () => {
    const response = await client.subscriptions.changePlan('sub_Iuaq622bbmmfOGrVTqdXv', {
      product_id: 'product_id',
      proration_billing_mode: 'prorated_immediately',
      quantity: 0,
      adaptive_currency_fees_inclusive: true,
      addons: [{ addon_id: 'addon_id', quantity: 0 }],
      cancel_older_payment_link: true,
      cancel_scheduled_change_plan: true,
      collect_via_payment_link: true,
      credit: 'customer_balance',
      discount_code: 'discount_code',
      discount_codes: ['string'],
      effective_at: 'immediately',
      invoice: {
        collection_method: 'auto_charge',
        finalize: true,
        payment_terms: { type: 'due_on_receipt' },
      },
      metadata: { foo: 'string' },
      on_payment_failure: 'prevent_change',
      return_url: 'return_url',
    });
  });

  test('retrieveUsageHistory', async () => {
    const responsePromise = client.subscriptions.retrieveUsageHistory('sub_Iuaq622bbmmfOGrVTqdXv');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveUsageHistory: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.subscriptions.retrieveUsageHistory(
        'sub_Iuaq622bbmmfOGrVTqdXv',
        {
          end_date: '2019-12-27T18:11:19.117Z',
          meter_id: 'meter_id',
          page_number: 0,
          page_size: 0,
          start_date: '2019-12-27T18:11:19.117Z',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(DodoPayments.NotFoundError);
  });

  test('updatePaymentMethod: only required params', async () => {
    const responsePromise = client.subscriptions.updatePaymentMethod('sub_Iuaq622bbmmfOGrVTqdXv', {
      payment_method: { type: 'new' },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updatePaymentMethod: required and optional params', async () => {
    const response = await client.subscriptions.updatePaymentMethod('sub_Iuaq622bbmmfOGrVTqdXv', {
      payment_method: {
        type: 'new',
        allowed_payment_method_types: ['ach'],
        return_url: 'return_url',
      },
    });
  });

  test('previewChangePlan: only required params', async () => {
    const responsePromise = client.subscriptions.previewChangePlan('sub_Iuaq622bbmmfOGrVTqdXv', {
      product_id: 'product_id',
      proration_billing_mode: 'prorated_immediately',
      quantity: 0,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('previewChangePlan: required and optional params', async () => {
    const response = await client.subscriptions.previewChangePlan('sub_Iuaq622bbmmfOGrVTqdXv', {
      product_id: 'product_id',
      proration_billing_mode: 'prorated_immediately',
      quantity: 0,
      adaptive_currency_fees_inclusive: true,
      addons: [{ addon_id: 'addon_id', quantity: 0 }],
      cancel_older_payment_link: true,
      cancel_scheduled_change_plan: true,
      collect_via_payment_link: true,
      credit: 'customer_balance',
      discount_code: 'discount_code',
      discount_codes: ['string'],
      effective_at: 'immediately',
      invoice: {
        collection_method: 'auto_charge',
        finalize: true,
        payment_terms: { type: 'due_on_receipt' },
      },
      metadata: { foo: 'string' },
      on_payment_failure: 'prevent_change',
      return_url: 'return_url',
    });
  });

  test('retrieveCreditUsage', async () => {
    const responsePromise = client.subscriptions.retrieveCreditUsage('sub_Iuaq622bbmmfOGrVTqdXv');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('cancelChangePlan', async () => {
    const responsePromise = client.subscriptions.cancelChangePlan('sub_Iuaq622bbmmfOGrVTqdXv');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveUpcomingInvoice', async () => {
    const responsePromise = client.subscriptions.retrieveUpcomingInvoice('subscription_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('startTrial: only required params', async () => {
    const responsePromise = client.subscriptions.startTrial({
      collection_method: 'auto_charge',
      currency: 'AED',
      customer_id: 'customer_id',
      product_id: 'product_id',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('startTrial: required and optional params', async () => {
    const response = await client.subscriptions.startTrial({
      collection_method: 'auto_charge',
      currency: 'AED',
      customer_id: 'customer_id',
      product_id: 'product_id',
      billing_address: {
        country: 'AF',
        city: 'city',
        state: 'state',
        street: 'street',
        zipcode: 'zipcode',
      },
      payment_method_id: 'payment_method_id',
      payment_terms: { type: 'due_on_receipt' },
      quantity: 0,
      review_required: true,
      tax_id: 'tax_id',
      trial_period_days: 0,
      'Idempotency-Key': 'Idempotency-Key',
    });
  });
});
