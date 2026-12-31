// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { McpOptions } from './options';

export type SdkMethod = {
  clientCallName: string;
  fullyQualifiedName: string;
  httpMethod?: 'get' | 'post' | 'put' | 'patch' | 'delete' | 'query';
  httpPath?: string;
};

export const sdkMethods: SdkMethod[] = [
  {
    clientCallName: 'client.checkoutSessions.create',
    fullyQualifiedName: 'checkoutSessions.create',
    httpMethod: 'post',
    httpPath: '/checkouts',
  },
  {
    clientCallName: 'client.checkoutSessions.retrieve',
    fullyQualifiedName: 'checkoutSessions.retrieve',
    httpMethod: 'get',
    httpPath: '/checkouts/{id}',
  },
  {
    clientCallName: 'client.checkoutSessions.preview',
    fullyQualifiedName: 'checkoutSessions.preview',
    httpMethod: 'post',
    httpPath: '/checkouts/preview',
  },
  {
    clientCallName: 'client.checkoutSessions.expire',
    fullyQualifiedName: 'checkoutSessions.expire',
    httpMethod: 'post',
    httpPath: '/checkouts/{id}/expire',
  },
  {
    clientCallName: 'client.payments.list',
    fullyQualifiedName: 'payments.list',
    httpMethod: 'get',
    httpPath: '/payments',
  },
  {
    clientCallName: 'client.payments.create',
    fullyQualifiedName: 'payments.create',
    httpMethod: 'post',
    httpPath: '/payments',
  },
  {
    clientCallName: 'client.payments.retrieve',
    fullyQualifiedName: 'payments.retrieve',
    httpMethod: 'get',
    httpPath: '/payments/{payment_id}',
  },
  {
    clientCallName: 'client.payments.retrieveLineItems',
    fullyQualifiedName: 'payments.retrieveLineItems',
    httpMethod: 'get',
    httpPath: '/payments/{payment_id}/line-items',
  },
  {
    clientCallName: 'client.payments.retry',
    fullyQualifiedName: 'payments.retry',
    httpMethod: 'post',
    httpPath: '/payments/{payment_id}/retry',
  },
  {
    clientCallName: 'client.payments.cancel',
    fullyQualifiedName: 'payments.cancel',
    httpMethod: 'post',
    httpPath: '/payments/{payment_id}/cancel',
  },
  {
    clientCallName: 'client.payments.retrieveRetryState',
    fullyQualifiedName: 'payments.retrieveRetryState',
    httpMethod: 'get',
    httpPath: '/payments/{payment_id}/retry',
  },
  {
    clientCallName: 'client.subscriptions.list',
    fullyQualifiedName: 'subscriptions.list',
    httpMethod: 'get',
    httpPath: '/subscriptions',
  },
  {
    clientCallName: 'client.subscriptions.create',
    fullyQualifiedName: 'subscriptions.create',
    httpMethod: 'post',
    httpPath: '/subscriptions',
  },
  {
    clientCallName: 'client.subscriptions.retrieve',
    fullyQualifiedName: 'subscriptions.retrieve',
    httpMethod: 'get',
    httpPath: '/subscriptions/{subscription_id}',
  },
  {
    clientCallName: 'client.subscriptions.update',
    fullyQualifiedName: 'subscriptions.update',
    httpMethod: 'patch',
    httpPath: '/subscriptions/{subscription_id}',
  },
  {
    clientCallName: 'client.subscriptions.charge',
    fullyQualifiedName: 'subscriptions.charge',
    httpMethod: 'post',
    httpPath: '/subscriptions/{subscription_id}/charge',
  },
  {
    clientCallName: 'client.subscriptions.changePlan',
    fullyQualifiedName: 'subscriptions.changePlan',
    httpMethod: 'post',
    httpPath: '/subscriptions/{subscription_id}/change-plan',
  },
  {
    clientCallName: 'client.subscriptions.retrieveUsageHistory',
    fullyQualifiedName: 'subscriptions.retrieveUsageHistory',
    httpMethod: 'get',
    httpPath: '/subscriptions/{subscription_id}/usage-history',
  },
  {
    clientCallName: 'client.subscriptions.updatePaymentMethod',
    fullyQualifiedName: 'subscriptions.updatePaymentMethod',
    httpMethod: 'post',
    httpPath: '/subscriptions/{subscription_id}/update-payment-method',
  },
  {
    clientCallName: 'client.subscriptions.previewChangePlan',
    fullyQualifiedName: 'subscriptions.previewChangePlan',
    httpMethod: 'post',
    httpPath: '/subscriptions/{subscription_id}/change-plan/preview',
  },
  {
    clientCallName: 'client.subscriptions.retrieveCreditUsage',
    fullyQualifiedName: 'subscriptions.retrieveCreditUsage',
    httpMethod: 'get',
    httpPath: '/subscriptions/{subscription_id}/credit-usage',
  },
  {
    clientCallName: 'client.subscriptions.cancelChangePlan',
    fullyQualifiedName: 'subscriptions.cancelChangePlan',
    httpMethod: 'delete',
    httpPath: '/subscriptions/{subscription_id}/change-plan/scheduled',
  },
  {
    clientCallName: 'client.subscriptions.retrieveUpcomingInvoice',
    fullyQualifiedName: 'subscriptions.retrieveUpcomingInvoice',
    httpMethod: 'get',
    httpPath: '/subscriptions/{subscription_id}/upcoming-invoice',
  },
  {
    clientCallName: 'client.subscriptions.startTrial',
    fullyQualifiedName: 'subscriptions.startTrial',
    httpMethod: 'post',
    httpPath: '/billing/subscriptions',
  },
  {
    clientCallName: 'client.invoices.list',
    fullyQualifiedName: 'invoices.list',
    httpMethod: 'get',
    httpPath: '/billing/invoices',
  },
  {
    clientCallName: 'client.invoices.create',
    fullyQualifiedName: 'invoices.create',
    httpMethod: 'post',
    httpPath: '/billing/invoices',
  },
  {
    clientCallName: 'client.invoices.retrieve',
    fullyQualifiedName: 'invoices.retrieve',
    httpMethod: 'get',
    httpPath: '/billing/invoices/{invoice_id}',
  },
  {
    clientCallName: 'client.invoices.update',
    fullyQualifiedName: 'invoices.update',
    httpMethod: 'patch',
    httpPath: '/billing/invoices/{invoice_id}',
  },
  {
    clientCallName: 'client.invoices.delete',
    fullyQualifiedName: 'invoices.delete',
    httpMethod: 'delete',
    httpPath: '/billing/invoices/{invoice_id}',
  },
  {
    clientCallName: 'client.invoices.preview',
    fullyQualifiedName: 'invoices.preview',
    httpMethod: 'post',
    httpPath: '/billing/invoices/preview',
  },
  {
    clientCallName: 'client.invoices.previewExisting',
    fullyQualifiedName: 'invoices.previewExisting',
    httpMethod: 'get',
    httpPath: '/billing/invoices/{invoice_id}/preview',
  },
  {
    clientCallName: 'client.invoices.finalize',
    fullyQualifiedName: 'invoices.finalize',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/finalize',
  },
  {
    clientCallName: 'client.invoices.send',
    fullyQualifiedName: 'invoices.send',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/send',
  },
  {
    clientCallName: 'client.invoices.void',
    fullyQualifiedName: 'invoices.void',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/void',
  },
  {
    clientCallName: 'client.invoices.retry',
    fullyQualifiedName: 'invoices.retry',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/retry',
  },
  {
    clientCallName: 'client.invoices.duplicate',
    fullyQualifiedName: 'invoices.duplicate',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/duplicate',
  },
  {
    clientCallName: 'client.invoices.markUncollectable',
    fullyQualifiedName: 'invoices.markUncollectable',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/mark-uncollectable',
  },
  {
    clientCallName: 'client.invoices.addNote',
    fullyQualifiedName: 'invoices.addNote',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/notes',
  },
  {
    clientCallName: 'client.invoices.listEvents',
    fullyQualifiedName: 'invoices.listEvents',
    httpMethod: 'get',
    httpPath: '/billing/invoices/{invoice_id}/events',
  },
  {
    clientCallName: 'client.invoices.createHostedLink',
    fullyQualifiedName: 'invoices.createHostedLink',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/hosted-link',
  },
  {
    clientCallName: 'client.invoices.updateDunning',
    fullyQualifiedName: 'invoices.updateDunning',
    httpMethod: 'post',
    httpPath: '/billing/invoices/{invoice_id}/dunning',
  },
  {
    clientCallName: 'client.invoices.payments.retrieve',
    fullyQualifiedName: 'invoices.payments.retrieve',
    httpMethod: 'get',
    httpPath: '/invoices/payments/{payment_id}',
  },
  {
    clientCallName: 'client.invoices.payments.retrieveRefund',
    fullyQualifiedName: 'invoices.payments.retrieveRefund',
    httpMethod: 'get',
    httpPath: '/invoices/refunds/{refund_id}',
  },
  {
    clientCallName: 'client.invoices.payments.retrievePayout',
    fullyQualifiedName: 'invoices.payments.retrievePayout',
    httpMethod: 'get',
    httpPath: '/invoices/payouts/{payout_id}',
  },
  {
    clientCallName: 'client.licenses.activate',
    fullyQualifiedName: 'licenses.activate',
    httpMethod: 'post',
    httpPath: '/licenses/activate',
  },
  {
    clientCallName: 'client.licenses.deactivate',
    fullyQualifiedName: 'licenses.deactivate',
    httpMethod: 'post',
    httpPath: '/licenses/deactivate',
  },
  {
    clientCallName: 'client.licenses.validate',
    fullyQualifiedName: 'licenses.validate',
    httpMethod: 'post',
    httpPath: '/licenses/validate',
  },
  {
    clientCallName: 'client.licenseKeys.list',
    fullyQualifiedName: 'licenseKeys.list',
    httpMethod: 'get',
    httpPath: '/license_keys',
  },
  {
    clientCallName: 'client.licenseKeys.retrieve',
    fullyQualifiedName: 'licenseKeys.retrieve',
    httpMethod: 'get',
    httpPath: '/license_keys/{id}',
  },
  {
    clientCallName: 'client.licenseKeys.update',
    fullyQualifiedName: 'licenseKeys.update',
    httpMethod: 'patch',
    httpPath: '/license_keys/{id}',
  },
  {
    clientCallName: 'client.licenseKeys.create',
    fullyQualifiedName: 'licenseKeys.create',
    httpMethod: 'post',
    httpPath: '/license_keys',
  },
  {
    clientCallName: 'client.licenseKeyInstances.list',
    fullyQualifiedName: 'licenseKeyInstances.list',
    httpMethod: 'get',
    httpPath: '/license_key_instances',
  },
  {
    clientCallName: 'client.licenseKeyInstances.retrieve',
    fullyQualifiedName: 'licenseKeyInstances.retrieve',
    httpMethod: 'get',
    httpPath: '/license_key_instances/{id}',
  },
  {
    clientCallName: 'client.licenseKeyInstances.update',
    fullyQualifiedName: 'licenseKeyInstances.update',
    httpMethod: 'patch',
    httpPath: '/license_key_instances/{id}',
  },
  {
    clientCallName: 'client.customers.list',
    fullyQualifiedName: 'customers.list',
    httpMethod: 'get',
    httpPath: '/customers',
  },
  {
    clientCallName: 'client.customers.retrieve',
    fullyQualifiedName: 'customers.retrieve',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}',
  },
  {
    clientCallName: 'client.customers.create',
    fullyQualifiedName: 'customers.create',
    httpMethod: 'post',
    httpPath: '/customers',
  },
  {
    clientCallName: 'client.customers.update',
    fullyQualifiedName: 'customers.update',
    httpMethod: 'patch',
    httpPath: '/customers/{customer_id}',
  },
  {
    clientCallName: 'client.customers.retrievePaymentMethods',
    fullyQualifiedName: 'customers.retrievePaymentMethods',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/payment-methods',
  },
  {
    clientCallName: 'client.customers.listCreditEntitlements',
    fullyQualifiedName: 'customers.listCreditEntitlements',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/credit-entitlements',
  },
  {
    clientCallName: 'client.customers.deletePaymentMethod',
    fullyQualifiedName: 'customers.deletePaymentMethod',
    httpMethod: 'delete',
    httpPath: '/customers/{customer_id}/payment-methods/{payment_method_id}',
  },
  {
    clientCallName: 'client.customers.listEntitlements',
    fullyQualifiedName: 'customers.listEntitlements',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/entitlements',
  },
  {
    clientCallName: 'client.customers.listEntitlementGrants',
    fullyQualifiedName: 'customers.listEntitlementGrants',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/entitlement-grants',
  },
  {
    clientCallName: 'client.customers.customerPortal.create',
    fullyQualifiedName: 'customers.customerPortal.create',
    httpMethod: 'post',
    httpPath: '/customers/{customer_id}/customer-portal/session',
  },
  {
    clientCallName: 'client.customers.wallets.list',
    fullyQualifiedName: 'customers.wallets.list',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/wallets',
  },
  {
    clientCallName: 'client.customers.wallets.ledgerEntries.list',
    fullyQualifiedName: 'customers.wallets.ledgerEntries.list',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/wallets/ledger-entries',
  },
  {
    clientCallName: 'client.customers.wallets.ledgerEntries.create',
    fullyQualifiedName: 'customers.wallets.ledgerEntries.create',
    httpMethod: 'post',
    httpPath: '/customers/{customer_id}/wallets/ledger-entries',
  },
  {
    clientCallName: 'client.customers.emails.list',
    fullyQualifiedName: 'customers.emails.list',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/emails',
  },
  {
    clientCallName: 'client.customers.emails.retrieveBody',
    fullyQualifiedName: 'customers.emails.retrieveBody',
    httpMethod: 'get',
    httpPath: '/customers/{customer_id}/emails/{email_log_id}/body',
  },
  {
    clientCallName: 'client.blocklist.customers.list',
    fullyQualifiedName: 'blocklist.customers.list',
    httpMethod: 'get',
    httpPath: '/blocklist/customers',
  },
  {
    clientCallName: 'client.blocklist.customers.create',
    fullyQualifiedName: 'blocklist.customers.create',
    httpMethod: 'post',
    httpPath: '/blocklist/customers',
  },
  {
    clientCallName: 'client.blocklist.customers.retrieve',
    fullyQualifiedName: 'blocklist.customers.retrieve',
    httpMethod: 'get',
    httpPath: '/blocklist/customers/{entry_id}',
  },
  {
    clientCallName: 'client.blocklist.customers.delete',
    fullyQualifiedName: 'blocklist.customers.delete',
    httpMethod: 'delete',
    httpPath: '/blocklist/customers/{entry_id}',
  },
  {
    clientCallName: 'client.blocklist.customers.notes.create',
    fullyQualifiedName: 'blocklist.customers.notes.create',
    httpMethod: 'post',
    httpPath: '/blocklist/customers/{entry_id}/notes',
  },
  {
    clientCallName: 'client.blocklist.customers.notes.update',
    fullyQualifiedName: 'blocklist.customers.notes.update',
    httpMethod: 'patch',
    httpPath: '/blocklist/customers/{entry_id}/notes/{note_id}',
  },
  {
    clientCallName: 'client.refunds.list',
    fullyQualifiedName: 'refunds.list',
    httpMethod: 'get',
    httpPath: '/refunds',
  },
  {
    clientCallName: 'client.refunds.create',
    fullyQualifiedName: 'refunds.create',
    httpMethod: 'post',
    httpPath: '/refunds',
  },
  {
    clientCallName: 'client.refunds.retrieve',
    fullyQualifiedName: 'refunds.retrieve',
    httpMethod: 'get',
    httpPath: '/refunds/{refund_id}',
  },
  {
    clientCallName: 'client.disputes.list',
    fullyQualifiedName: 'disputes.list',
    httpMethod: 'get',
    httpPath: '/disputes',
  },
  {
    clientCallName: 'client.disputes.retrieve',
    fullyQualifiedName: 'disputes.retrieve',
    httpMethod: 'get',
    httpPath: '/disputes/{dispute_id}',
  },
  {
    clientCallName: 'client.disputes.accept',
    fullyQualifiedName: 'disputes.accept',
    httpMethod: 'post',
    httpPath: '/disputes/{dispute_id}/accept',
  },
  {
    clientCallName: 'client.disputes.challenge',
    fullyQualifiedName: 'disputes.challenge',
    httpMethod: 'post',
    httpPath: '/disputes/{dispute_id}/challenge',
  },
  {
    clientCallName: 'client.disputes.evidences.list',
    fullyQualifiedName: 'disputes.evidences.list',
    httpMethod: 'get',
    httpPath: '/disputes/{dispute_id}/evidences',
  },
  {
    clientCallName: 'client.disputes.evidences.retrieve',
    fullyQualifiedName: 'disputes.evidences.retrieve',
    httpMethod: 'get',
    httpPath: '/disputes/{dispute_id}/evidences/{evidence_id}',
  },
  {
    clientCallName: 'client.disputes.evidenceFiles.create',
    fullyQualifiedName: 'disputes.evidenceFiles.create',
    httpMethod: 'post',
    httpPath: '/disputes/{dispute_id}/evidence-files',
  },
  {
    clientCallName: 'client.payouts.list',
    fullyQualifiedName: 'payouts.list',
    httpMethod: 'get',
    httpPath: '/payouts',
  },
  {
    clientCallName: 'client.payouts.breakup.retrieve',
    fullyQualifiedName: 'payouts.breakup.retrieve',
    httpMethod: 'get',
    httpPath: '/payouts/{payout_id}/breakup',
  },
  {
    clientCallName: 'client.payouts.breakup.details.list',
    fullyQualifiedName: 'payouts.breakup.details.list',
    httpMethod: 'get',
    httpPath: '/payouts/{payout_id}/breakup/details',
  },
  {
    clientCallName: 'client.payouts.breakup.details.downloadCsv',
    fullyQualifiedName: 'payouts.breakup.details.downloadCsv',
    httpMethod: 'get',
    httpPath: '/payouts/{payout_id}/breakup/details/csv',
  },
  {
    clientCallName: 'client.payouts.breakup.details.downloadXlsx',
    fullyQualifiedName: 'payouts.breakup.details.downloadXlsx',
    httpMethod: 'get',
    httpPath: '/payouts/{payout_id}/breakup/details/xlsx',
  },
  {
    clientCallName: 'client.products.list',
    fullyQualifiedName: 'products.list',
    httpMethod: 'get',
    httpPath: '/products',
  },
  {
    clientCallName: 'client.products.create',
    fullyQualifiedName: 'products.create',
    httpMethod: 'post',
    httpPath: '/products',
  },
  {
    clientCallName: 'client.products.retrieve',
    fullyQualifiedName: 'products.retrieve',
    httpMethod: 'get',
    httpPath: '/products/{id}',
  },
  {
    clientCallName: 'client.products.update',
    fullyQualifiedName: 'products.update',
    httpMethod: 'patch',
    httpPath: '/products/{id}',
  },
  {
    clientCallName: 'client.products.archive',
    fullyQualifiedName: 'products.archive',
    httpMethod: 'delete',
    httpPath: '/products/{id}',
  },
  {
    clientCallName: 'client.products.unarchive',
    fullyQualifiedName: 'products.unarchive',
    httpMethod: 'post',
    httpPath: '/products/{id}/unarchive',
  },
  {
    clientCallName: 'client.products.updateFiles',
    fullyQualifiedName: 'products.updateFiles',
    httpMethod: 'put',
    httpPath: '/products/{id}/files',
  },
  {
    clientCallName: 'client.products.translations.list',
    fullyQualifiedName: 'products.translations.list',
    httpMethod: 'get',
    httpPath: '/products/{id}/translations',
  },
  {
    clientCallName: 'client.products.translations.update',
    fullyQualifiedName: 'products.translations.update',
    httpMethod: 'put',
    httpPath: '/products/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.products.translations.delete',
    fullyQualifiedName: 'products.translations.delete',
    httpMethod: 'delete',
    httpPath: '/products/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.products.images.update',
    fullyQualifiedName: 'products.images.update',
    httpMethod: 'put',
    httpPath: '/products/{id}/images',
  },
  {
    clientCallName: 'client.products.shortLinks.list',
    fullyQualifiedName: 'products.shortLinks.list',
    httpMethod: 'get',
    httpPath: '/products/short_links',
  },
  {
    clientCallName: 'client.products.shortLinks.create',
    fullyQualifiedName: 'products.shortLinks.create',
    httpMethod: 'post',
    httpPath: '/products/{id}/short_links',
  },
  {
    clientCallName: 'client.products.localizedPrices.list',
    fullyQualifiedName: 'products.localizedPrices.list',
    httpMethod: 'get',
    httpPath: '/products/{product_id}/localized-prices',
  },
  {
    clientCallName: 'client.products.localizedPrices.create',
    fullyQualifiedName: 'products.localizedPrices.create',
    httpMethod: 'post',
    httpPath: '/products/{product_id}/localized-prices',
  },
  {
    clientCallName: 'client.products.localizedPrices.retrieve',
    fullyQualifiedName: 'products.localizedPrices.retrieve',
    httpMethod: 'get',
    httpPath: '/products/{product_id}/localized-prices/{id}',
  },
  {
    clientCallName: 'client.products.localizedPrices.update',
    fullyQualifiedName: 'products.localizedPrices.update',
    httpMethod: 'patch',
    httpPath: '/products/{product_id}/localized-prices/{id}',
  },
  {
    clientCallName: 'client.products.localizedPrices.archive',
    fullyQualifiedName: 'products.localizedPrices.archive',
    httpMethod: 'delete',
    httpPath: '/products/{product_id}/localized-prices/{id}',
  },
  {
    clientCallName: 'client.misc.listSupportedCountries',
    fullyQualifiedName: 'misc.listSupportedCountries',
    httpMethod: 'get',
    httpPath: '/checkout/supported_countries',
  },
  {
    clientCallName: 'client.misc.listLocales',
    fullyQualifiedName: 'misc.listLocales',
    httpMethod: 'get',
    httpPath: '/locales',
  },
  {
    clientCallName: 'client.discounts.list',
    fullyQualifiedName: 'discounts.list',
    httpMethod: 'get',
    httpPath: '/discounts',
  },
  {
    clientCallName: 'client.discounts.create',
    fullyQualifiedName: 'discounts.create',
    httpMethod: 'post',
    httpPath: '/discounts',
  },
  {
    clientCallName: 'client.discounts.retrieve',
    fullyQualifiedName: 'discounts.retrieve',
    httpMethod: 'get',
    httpPath: '/discounts/{discount_id}',
  },
  {
    clientCallName: 'client.discounts.delete',
    fullyQualifiedName: 'discounts.delete',
    httpMethod: 'delete',
    httpPath: '/discounts/{discount_id}',
  },
  {
    clientCallName: 'client.discounts.update',
    fullyQualifiedName: 'discounts.update',
    httpMethod: 'patch',
    httpPath: '/discounts/{discount_id}',
  },
  {
    clientCallName: 'client.discounts.retrieveByCode',
    fullyQualifiedName: 'discounts.retrieveByCode',
    httpMethod: 'get',
    httpPath: '/discounts/code/{code}',
  },
  {
    clientCallName: 'client.discounts.retrieveReservations',
    fullyQualifiedName: 'discounts.retrieveReservations',
    httpMethod: 'get',
    httpPath: '/discounts/{discount_id}/reservations',
  },
  {
    clientCallName: 'client.upsellFunnels.list',
    fullyQualifiedName: 'upsellFunnels.list',
    httpMethod: 'get',
    httpPath: '/upsell-funnels',
  },
  {
    clientCallName: 'client.upsellFunnels.create',
    fullyQualifiedName: 'upsellFunnels.create',
    httpMethod: 'post',
    httpPath: '/upsell-funnels',
  },
  {
    clientCallName: 'client.upsellFunnels.retrieve',
    fullyQualifiedName: 'upsellFunnels.retrieve',
    httpMethod: 'get',
    httpPath: '/upsell-funnels/{id}',
  },
  {
    clientCallName: 'client.upsellFunnels.update',
    fullyQualifiedName: 'upsellFunnels.update',
    httpMethod: 'patch',
    httpPath: '/upsell-funnels/{id}',
  },
  {
    clientCallName: 'client.upsellFunnels.updateDraft',
    fullyQualifiedName: 'upsellFunnels.updateDraft',
    httpMethod: 'put',
    httpPath: '/upsell-funnels/{id}/draft',
  },
  {
    clientCallName: 'client.upsellFunnels.publish',
    fullyQualifiedName: 'upsellFunnels.publish',
    httpMethod: 'post',
    httpPath: '/upsell-funnels/{id}/publish',
  },
  {
    clientCallName: 'client.upsellFunnels.unpublish',
    fullyQualifiedName: 'upsellFunnels.unpublish',
    httpMethod: 'post',
    httpPath: '/upsell-funnels/{id}/unpublish',
  },
  {
    clientCallName: 'client.upsellFunnels.archive',
    fullyQualifiedName: 'upsellFunnels.archive',
    httpMethod: 'post',
    httpPath: '/upsell-funnels/{id}/archive',
  },
  {
    clientCallName: 'client.upsellFunnels.restore',
    fullyQualifiedName: 'upsellFunnels.restore',
    httpMethod: 'post',
    httpPath: '/upsell-funnels/{id}/restore',
  },
  {
    clientCallName: 'client.upsellFunnels.retrieveReport',
    fullyQualifiedName: 'upsellFunnels.retrieveReport',
    httpMethod: 'get',
    httpPath: '/upsell-funnels/{id}/report',
  },
  {
    clientCallName: 'client.upsellFunnels.retrieveProductOptions',
    fullyQualifiedName: 'upsellFunnels.retrieveProductOptions',
    httpMethod: 'get',
    httpPath: '/upsell-funnels/product-options',
  },
  {
    clientCallName: 'client.upsellJourneys.retrieve',
    fullyQualifiedName: 'upsellJourneys.retrieve',
    httpMethod: 'get',
    httpPath: '/upsell-journeys/{id}',
  },
  {
    clientCallName: 'client.addons.list',
    fullyQualifiedName: 'addons.list',
    httpMethod: 'get',
    httpPath: '/addons',
  },
  {
    clientCallName: 'client.addons.create',
    fullyQualifiedName: 'addons.create',
    httpMethod: 'post',
    httpPath: '/addons',
  },
  {
    clientCallName: 'client.addons.retrieve',
    fullyQualifiedName: 'addons.retrieve',
    httpMethod: 'get',
    httpPath: '/addons/{id}',
  },
  {
    clientCallName: 'client.addons.update',
    fullyQualifiedName: 'addons.update',
    httpMethod: 'patch',
    httpPath: '/addons/{id}',
  },
  {
    clientCallName: 'client.addons.updateImages',
    fullyQualifiedName: 'addons.updateImages',
    httpMethod: 'put',
    httpPath: '/addons/{id}/images',
  },
  {
    clientCallName: 'client.addons.delete',
    fullyQualifiedName: 'addons.delete',
    httpMethod: 'delete',
    httpPath: '/addons/{id}',
  },
  {
    clientCallName: 'client.addons.unarchive',
    fullyQualifiedName: 'addons.unarchive',
    httpMethod: 'post',
    httpPath: '/addons/{id}/unarchive',
  },
  {
    clientCallName: 'client.addons.translations.list',
    fullyQualifiedName: 'addons.translations.list',
    httpMethod: 'get',
    httpPath: '/addons/{id}/translations',
  },
  {
    clientCallName: 'client.addons.translations.update',
    fullyQualifiedName: 'addons.translations.update',
    httpMethod: 'put',
    httpPath: '/addons/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.addons.translations.delete',
    fullyQualifiedName: 'addons.translations.delete',
    httpMethod: 'delete',
    httpPath: '/addons/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.brands.list',
    fullyQualifiedName: 'brands.list',
    httpMethod: 'get',
    httpPath: '/brands',
  },
  {
    clientCallName: 'client.brands.create',
    fullyQualifiedName: 'brands.create',
    httpMethod: 'post',
    httpPath: '/brands',
  },
  {
    clientCallName: 'client.brands.retrieve',
    fullyQualifiedName: 'brands.retrieve',
    httpMethod: 'get',
    httpPath: '/brands/{id}',
  },
  {
    clientCallName: 'client.brands.update',
    fullyQualifiedName: 'brands.update',
    httpMethod: 'patch',
    httpPath: '/brands/{id}',
  },
  {
    clientCallName: 'client.brands.updateImages',
    fullyQualifiedName: 'brands.updateImages',
    httpMethod: 'put',
    httpPath: '/brands/{id}/images',
  },
  {
    clientCallName: 'client.brands.archive',
    fullyQualifiedName: 'brands.archive',
    httpMethod: 'post',
    httpPath: '/brands/{id}/archive',
  },
  {
    clientCallName: 'client.brands.policies.retrieve',
    fullyQualifiedName: 'brands.policies.retrieve',
    httpMethod: 'get',
    httpPath: '/brands/{id}/policies',
  },
  {
    clientCallName: 'client.brands.policies.update',
    fullyQualifiedName: 'brands.policies.update',
    httpMethod: 'put',
    httpPath: '/brands/{id}/policies',
  },
  {
    clientCallName: 'client.webhooks.list',
    fullyQualifiedName: 'webhooks.list',
    httpMethod: 'get',
    httpPath: '/webhooks',
  },
  {
    clientCallName: 'client.webhooks.create',
    fullyQualifiedName: 'webhooks.create',
    httpMethod: 'post',
    httpPath: '/webhooks',
  },
  {
    clientCallName: 'client.webhooks.retrieve',
    fullyQualifiedName: 'webhooks.retrieve',
    httpMethod: 'get',
    httpPath: '/webhooks/{webhook_id}',
  },
  {
    clientCallName: 'client.webhooks.delete',
    fullyQualifiedName: 'webhooks.delete',
    httpMethod: 'delete',
    httpPath: '/webhooks/{webhook_id}',
  },
  {
    clientCallName: 'client.webhooks.update',
    fullyQualifiedName: 'webhooks.update',
    httpMethod: 'patch',
    httpPath: '/webhooks/{webhook_id}',
  },
  {
    clientCallName: 'client.webhooks.retrieveSecret',
    fullyQualifiedName: 'webhooks.retrieveSecret',
    httpMethod: 'get',
    httpPath: '/webhooks/{webhook_id}/secret',
  },
  { clientCallName: 'client.webhooks.unwrap', fullyQualifiedName: 'webhooks.unwrap' },
  { clientCallName: 'client.webhooks.unsafeUnwrap', fullyQualifiedName: 'webhooks.unsafeUnwrap' },
  {
    clientCallName: 'client.webhooks.headers.retrieve',
    fullyQualifiedName: 'webhooks.headers.retrieve',
    httpMethod: 'get',
    httpPath: '/webhooks/{webhook_id}/headers',
  },
  {
    clientCallName: 'client.webhooks.headers.update',
    fullyQualifiedName: 'webhooks.headers.update',
    httpMethod: 'patch',
    httpPath: '/webhooks/{webhook_id}/headers',
  },
  {
    clientCallName: 'client.usageEvents.ingest',
    fullyQualifiedName: 'usageEvents.ingest',
    httpMethod: 'post',
    httpPath: '/events/ingest',
  },
  {
    clientCallName: 'client.usageEvents.list',
    fullyQualifiedName: 'usageEvents.list',
    httpMethod: 'get',
    httpPath: '/events',
  },
  {
    clientCallName: 'client.usageEvents.retrieve',
    fullyQualifiedName: 'usageEvents.retrieve',
    httpMethod: 'get',
    httpPath: '/events/{event_id}',
  },
  {
    clientCallName: 'client.meters.list',
    fullyQualifiedName: 'meters.list',
    httpMethod: 'get',
    httpPath: '/meters',
  },
  {
    clientCallName: 'client.meters.create',
    fullyQualifiedName: 'meters.create',
    httpMethod: 'post',
    httpPath: '/meters',
  },
  {
    clientCallName: 'client.meters.retrieve',
    fullyQualifiedName: 'meters.retrieve',
    httpMethod: 'get',
    httpPath: '/meters/{id}',
  },
  {
    clientCallName: 'client.meters.update',
    fullyQualifiedName: 'meters.update',
    httpMethod: 'patch',
    httpPath: '/meters/{id}',
  },
  {
    clientCallName: 'client.meters.archive',
    fullyQualifiedName: 'meters.archive',
    httpMethod: 'delete',
    httpPath: '/meters/{id}',
  },
  {
    clientCallName: 'client.meters.unarchive',
    fullyQualifiedName: 'meters.unarchive',
    httpMethod: 'post',
    httpPath: '/meters/{id}/unarchive',
  },
  {
    clientCallName: 'client.meters.translations.list',
    fullyQualifiedName: 'meters.translations.list',
    httpMethod: 'get',
    httpPath: '/meters/{id}/translations',
  },
  {
    clientCallName: 'client.meters.translations.update',
    fullyQualifiedName: 'meters.translations.update',
    httpMethod: 'put',
    httpPath: '/meters/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.meters.translations.delete',
    fullyQualifiedName: 'meters.translations.delete',
    httpMethod: 'delete',
    httpPath: '/meters/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.balances.retrieveLedger',
    fullyQualifiedName: 'balances.retrieveLedger',
    httpMethod: 'get',
    httpPath: '/balances/ledger',
  },
  {
    clientCallName: 'client.creditEntitlements.list',
    fullyQualifiedName: 'creditEntitlements.list',
    httpMethod: 'get',
    httpPath: '/credit-entitlements',
  },
  {
    clientCallName: 'client.creditEntitlements.create',
    fullyQualifiedName: 'creditEntitlements.create',
    httpMethod: 'post',
    httpPath: '/credit-entitlements',
  },
  {
    clientCallName: 'client.creditEntitlements.retrieve',
    fullyQualifiedName: 'creditEntitlements.retrieve',
    httpMethod: 'get',
    httpPath: '/credit-entitlements/{id}',
  },
  {
    clientCallName: 'client.creditEntitlements.delete',
    fullyQualifiedName: 'creditEntitlements.delete',
    httpMethod: 'delete',
    httpPath: '/credit-entitlements/{id}',
  },
  {
    clientCallName: 'client.creditEntitlements.update',
    fullyQualifiedName: 'creditEntitlements.update',
    httpMethod: 'patch',
    httpPath: '/credit-entitlements/{id}',
  },
  {
    clientCallName: 'client.creditEntitlements.undelete',
    fullyQualifiedName: 'creditEntitlements.undelete',
    httpMethod: 'post',
    httpPath: '/credit-entitlements/{id}/undelete',
  },
  {
    clientCallName: 'client.creditEntitlements.translations.list',
    fullyQualifiedName: 'creditEntitlements.translations.list',
    httpMethod: 'get',
    httpPath: '/credit-entitlements/{id}/translations',
  },
  {
    clientCallName: 'client.creditEntitlements.translations.update',
    fullyQualifiedName: 'creditEntitlements.translations.update',
    httpMethod: 'put',
    httpPath: '/credit-entitlements/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.creditEntitlements.translations.delete',
    fullyQualifiedName: 'creditEntitlements.translations.delete',
    httpMethod: 'delete',
    httpPath: '/credit-entitlements/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.creditEntitlements.balances.list',
    fullyQualifiedName: 'creditEntitlements.balances.list',
    httpMethod: 'get',
    httpPath: '/credit-entitlements/{credit_entitlement_id}/balances',
  },
  {
    clientCallName: 'client.creditEntitlements.balances.retrieve',
    fullyQualifiedName: 'creditEntitlements.balances.retrieve',
    httpMethod: 'get',
    httpPath: '/credit-entitlements/{credit_entitlement_id}/balances/{customer_id}',
  },
  {
    clientCallName: 'client.creditEntitlements.balances.listGrants',
    fullyQualifiedName: 'creditEntitlements.balances.listGrants',
    httpMethod: 'get',
    httpPath: '/credit-entitlements/{credit_entitlement_id}/balances/{customer_id}/grants',
  },
  {
    clientCallName: 'client.creditEntitlements.balances.listLedger',
    fullyQualifiedName: 'creditEntitlements.balances.listLedger',
    httpMethod: 'get',
    httpPath: '/credit-entitlements/{credit_entitlement_id}/balances/{customer_id}/ledger',
  },
  {
    clientCallName: 'client.creditEntitlements.balances.createLedgerEntry',
    fullyQualifiedName: 'creditEntitlements.balances.createLedgerEntry',
    httpMethod: 'post',
    httpPath: '/credit-entitlements/{credit_entitlement_id}/balances/{customer_id}/ledger-entries',
  },
  {
    clientCallName: 'client.entitlements.list',
    fullyQualifiedName: 'entitlements.list',
    httpMethod: 'get',
    httpPath: '/entitlements',
  },
  {
    clientCallName: 'client.entitlements.create',
    fullyQualifiedName: 'entitlements.create',
    httpMethod: 'post',
    httpPath: '/entitlements',
  },
  {
    clientCallName: 'client.entitlements.retrieve',
    fullyQualifiedName: 'entitlements.retrieve',
    httpMethod: 'get',
    httpPath: '/entitlements/{id}',
  },
  {
    clientCallName: 'client.entitlements.delete',
    fullyQualifiedName: 'entitlements.delete',
    httpMethod: 'delete',
    httpPath: '/entitlements/{id}',
  },
  {
    clientCallName: 'client.entitlements.update',
    fullyQualifiedName: 'entitlements.update',
    httpMethod: 'patch',
    httpPath: '/entitlements/{id}',
  },
  {
    clientCallName: 'client.entitlements.translations.list',
    fullyQualifiedName: 'entitlements.translations.list',
    httpMethod: 'get',
    httpPath: '/entitlements/{id}/translations',
  },
  {
    clientCallName: 'client.entitlements.translations.update',
    fullyQualifiedName: 'entitlements.translations.update',
    httpMethod: 'put',
    httpPath: '/entitlements/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.entitlements.translations.delete',
    fullyQualifiedName: 'entitlements.translations.delete',
    httpMethod: 'delete',
    httpPath: '/entitlements/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.entitlements.files.upload',
    fullyQualifiedName: 'entitlements.files.upload',
    httpMethod: 'post',
    httpPath: '/entitlements/{id}/files',
  },
  {
    clientCallName: 'client.entitlements.files.delete',
    fullyQualifiedName: 'entitlements.files.delete',
    httpMethod: 'delete',
    httpPath: '/entitlements/{id}/files/{file_id}',
  },
  {
    clientCallName: 'client.entitlements.grants.list',
    fullyQualifiedName: 'entitlements.grants.list',
    httpMethod: 'get',
    httpPath: '/entitlements/{id}/grants',
  },
  {
    clientCallName: 'client.entitlements.grants.create',
    fullyQualifiedName: 'entitlements.grants.create',
    httpMethod: 'post',
    httpPath: '/entitlements/{id}/grants',
  },
  {
    clientCallName: 'client.entitlements.grants.update',
    fullyQualifiedName: 'entitlements.grants.update',
    httpMethod: 'patch',
    httpPath: '/entitlements/{id}/grants/{grant_id}',
  },
  {
    clientCallName: 'client.entitlements.grants.revoke',
    fullyQualifiedName: 'entitlements.grants.revoke',
    httpMethod: 'delete',
    httpPath: '/entitlements/{id}/grants/{grant_id}',
  },
  {
    clientCallName: 'client.entitlements.grants.listAll',
    fullyQualifiedName: 'entitlements.grants.listAll',
    httpMethod: 'get',
    httpPath: '/entitlements/grants',
  },
  {
    clientCallName: 'client.entitlements.grants.fulfillLicenseKey',
    fullyQualifiedName: 'entitlements.grants.fulfillLicenseKey',
    httpMethod: 'post',
    httpPath: '/grants/{grant_id}/license-key',
  },
  {
    clientCallName: 'client.productCollections.list',
    fullyQualifiedName: 'productCollections.list',
    httpMethod: 'get',
    httpPath: '/product-collections',
  },
  {
    clientCallName: 'client.productCollections.create',
    fullyQualifiedName: 'productCollections.create',
    httpMethod: 'post',
    httpPath: '/product-collections',
  },
  {
    clientCallName: 'client.productCollections.retrieve',
    fullyQualifiedName: 'productCollections.retrieve',
    httpMethod: 'get',
    httpPath: '/product-collections/{id}',
  },
  {
    clientCallName: 'client.productCollections.delete',
    fullyQualifiedName: 'productCollections.delete',
    httpMethod: 'delete',
    httpPath: '/product-collections/{id}',
  },
  {
    clientCallName: 'client.productCollections.update',
    fullyQualifiedName: 'productCollections.update',
    httpMethod: 'patch',
    httpPath: '/product-collections/{id}',
  },
  {
    clientCallName: 'client.productCollections.updateImages',
    fullyQualifiedName: 'productCollections.updateImages',
    httpMethod: 'put',
    httpPath: '/product-collections/{id}/images',
  },
  {
    clientCallName: 'client.productCollections.unarchive',
    fullyQualifiedName: 'productCollections.unarchive',
    httpMethod: 'post',
    httpPath: '/product-collections/{id}/unarchive',
  },
  {
    clientCallName: 'client.productCollections.translations.list',
    fullyQualifiedName: 'productCollections.translations.list',
    httpMethod: 'get',
    httpPath: '/product-collections/{id}/translations',
  },
  {
    clientCallName: 'client.productCollections.translations.update',
    fullyQualifiedName: 'productCollections.translations.update',
    httpMethod: 'put',
    httpPath: '/product-collections/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.productCollections.translations.delete',
    fullyQualifiedName: 'productCollections.translations.delete',
    httpMethod: 'delete',
    httpPath: '/product-collections/{id}/translations/{locale}',
  },
  {
    clientCallName: 'client.productCollections.groups.create',
    fullyQualifiedName: 'productCollections.groups.create',
    httpMethod: 'post',
    httpPath: '/product-collections/{id}/groups',
  },
  {
    clientCallName: 'client.productCollections.groups.delete',
    fullyQualifiedName: 'productCollections.groups.delete',
    httpMethod: 'delete',
    httpPath: '/product-collections/{id}/groups/{group_id}',
  },
  {
    clientCallName: 'client.productCollections.groups.update',
    fullyQualifiedName: 'productCollections.groups.update',
    httpMethod: 'patch',
    httpPath: '/product-collections/{id}/groups/{group_id}',
  },
  {
    clientCallName: 'client.productCollections.groups.items.create',
    fullyQualifiedName: 'productCollections.groups.items.create',
    httpMethod: 'post',
    httpPath: '/product-collections/{id}/groups/{group_id}/items',
  },
  {
    clientCallName: 'client.productCollections.groups.items.delete',
    fullyQualifiedName: 'productCollections.groups.items.delete',
    httpMethod: 'delete',
    httpPath: '/product-collections/{id}/groups/{group_id}/items/{item_id}',
  },
  {
    clientCallName: 'client.productCollections.groups.items.update',
    fullyQualifiedName: 'productCollections.groups.items.update',
    httpMethod: 'patch',
    httpPath: '/product-collections/{id}/groups/{group_id}/items/{item_id}',
  },
  {
    clientCallName: 'client.moderation.screen',
    fullyQualifiedName: 'moderation.screen',
    httpMethod: 'post',
    httpPath: '/moderation/screen',
  },
  {
    clientCallName: 'client.moderation.retrieveUsage',
    fullyQualifiedName: 'moderation.retrieveUsage',
    httpMethod: 'get',
    httpPath: '/moderation/usage',
  },
  {
    clientCallName: 'client.appInstallation.retrieveSettings',
    fullyQualifiedName: 'appInstallation.retrieveSettings',
    httpMethod: 'get',
    httpPath: '/app-installation/settings',
  },
  {
    clientCallName: 'client.auditLogs.list',
    fullyQualifiedName: 'auditLogs.list',
    httpMethod: 'get',
    httpPath: '/audit-logs',
  },
  {
    clientCallName: 'client.auditLogs.retrieve',
    fullyQualifiedName: 'auditLogs.retrieve',
    httpMethod: 'get',
    httpPath: '/audit-logs/{id}',
  },
  {
    clientCallName: 'client.securityHistory.list',
    fullyQualifiedName: 'securityHistory.list',
    httpMethod: 'get',
    httpPath: '/security-history',
  },
  {
    clientCallName: 'client.me.retrieve',
    fullyQualifiedName: 'me.retrieve',
    httpMethod: 'get',
    httpPath: '/me',
  },
];

function allowedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  if (!options) {
    return undefined;
  }

  let allowedMethods: SdkMethod[];

  if (options.codeAllowHttpGets || options.codeAllowedMethods) {
    // Start with nothing allowed and then add into it from options
    let allowedMethodsSet = new Set<SdkMethod>();

    if (options.codeAllowHttpGets) {
      // Add all methods that map to an HTTP GET
      sdkMethods
        .filter((method) => method.httpMethod === 'get')
        .forEach((method) => allowedMethodsSet.add(method));
    }

    if (options.codeAllowedMethods) {
      // Add all methods that match any of the allowed regexps
      const allowedRegexps = options.codeAllowedMethods.map((pattern) => {
        try {
          return new RegExp(pattern);
        } catch (e) {
          throw new Error(
            `Invalid regex pattern for allowed method: "${pattern}": ${e instanceof Error ? e.message : e}`,
          );
        }
      });

      sdkMethods
        .filter((method) => allowedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)))
        .forEach((method) => allowedMethodsSet.add(method));
    }

    allowedMethods = Array.from(allowedMethodsSet);
  } else {
    // Start with everything allowed
    allowedMethods = [...sdkMethods];
  }

  if (options.codeBlockedMethods) {
    // Filter down based on blocked regexps
    const blockedRegexps = options.codeBlockedMethods.map((pattern) => {
      try {
        return new RegExp(pattern);
      } catch (e) {
        throw new Error(
          `Invalid regex pattern for blocked method: "${pattern}": ${e instanceof Error ? e.message : e}`,
        );
      }
    });

    allowedMethods = allowedMethods.filter(
      (method) => !blockedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)),
    );
  }

  return allowedMethods;
}

export function blockedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  const allowedMethods = allowedMethodsForCodeTool(options);
  if (!allowedMethods) {
    return undefined;
  }

  const allowedSet = new Set(allowedMethods.map((method) => method.fullyQualifiedName));

  // Return any methods that are not explicitly allowed
  return sdkMethods.filter((method) => !allowedSet.has(method.fullyQualifiedName));
}
