// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { LocalDocsSearch } from '../src/local-docs-search';

describe('local docs search', () => {
  it('finds a method by its name', async () => {
    const search = await LocalDocsSearch.create();

    const { results } = search.search({ query: 'checkoutSessions.create' });

    expect(results[0]).toMatchObject({ method: 'client.checkoutSessions.create' });
  });

  it('finds a method by the name of a parameter', async () => {
    const search = await LocalDocsSearch.create();

    const { results } = search.search({ query: 'product_cart' });

    expect(results[0]).toMatchObject({ method: 'client.checkoutSessions.create' });
  });
});
