# CheckoutSessions

Types:

- <code><a href="./src/resources/checkout-sessions.ts">AppliedDiscount</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutAddon</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutSessionBillingAddress</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutSessionCustomization</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutSessionFlags</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutSessionRequest</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutSessionResponse</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutSessionStatus</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CustomField</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">DiscountCoverage</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">ProductItemReq</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">SubscriptionData</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">ThemeConfig</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">ThemeModeConfig</a></code>
- <code><a href="./src/resources/checkout-sessions.ts">CheckoutSessionPreviewResponse</a></code>

Methods:

- <code title="post /checkouts">client.checkoutSessions.<a href="./src/resources/checkout-sessions.ts">create</a>({ ...params }) -> CheckoutSessionResponse</code>
- <code title="get /checkouts/{id}">client.checkoutSessions.<a href="./src/resources/checkout-sessions.ts">retrieve</a>(id) -> CheckoutSessionStatus</code>
- <code title="post /checkouts/preview">client.checkoutSessions.<a href="./src/resources/checkout-sessions.ts">preview</a>({ ...params }) -> CheckoutSessionPreviewResponse</code>
- <code title="post /checkouts/{id}/expire">client.checkoutSessions.<a href="./src/resources/checkout-sessions.ts">expire</a>(id) -> CheckoutSessionStatus</code>

# Payments

Types:

- <code><a href="./src/resources/payments.ts">AcceptedPolicy</a></code>
- <code><a href="./src/resources/payments.ts">AttachExistingCustomer</a></code>
- <code><a href="./src/resources/payments.ts">BillingAddress</a></code>
- <code><a href="./src/resources/payments.ts">ChargeType</a></code>
- <code><a href="./src/resources/payments.ts">CreateNewCustomer</a></code>
- <code><a href="./src/resources/payments.ts">CustomFieldResponse</a></code>
- <code><a href="./src/resources/payments.ts">CustomerLimitedDetails</a></code>
- <code><a href="./src/resources/payments.ts">CustomerRequest</a></code>
- <code><a href="./src/resources/payments.ts">IntentStatus</a></code>
- <code><a href="./src/resources/payments.ts">ManualRetry</a></code>
- <code><a href="./src/resources/payments.ts">ManualRetryState</a></code>
- <code><a href="./src/resources/payments.ts">NewCustomer</a></code>
- <code><a href="./src/resources/payments.ts">OneTimeProductCartItem</a></code>
- <code><a href="./src/resources/payments.ts">Payment</a></code>
- <code><a href="./src/resources/payments.ts">PaymentMethodTypes</a></code>
- <code><a href="./src/resources/payments.ts">PaymentRefundStatus</a></code>
- <code><a href="./src/resources/payments.ts">RefundListItem</a></code>
- <code><a href="./src/resources/payments.ts">SubscriptionServicePeriod</a></code>
- <code><a href="./src/resources/payments.ts">ThreeDSFlow</a></code>
- <code><a href="./src/resources/payments.ts">ThreeDSStatus</a></code>
- <code><a href="./src/resources/payments.ts">PaymentCreateResponse</a></code>
- <code><a href="./src/resources/payments.ts">PaymentListResponse</a></code>
- <code><a href="./src/resources/payments.ts">PaymentRetrieveLineItemsResponse</a></code>

Methods:

- <code title="get /payments">client.payments.<a href="./src/resources/payments.ts">list</a>({ ...params }) -> PaymentListResponsesDefaultPageNumberPagination</code>
- <code title="post /payments">client.payments.<a href="./src/resources/payments.ts">create</a>({ ...params }) -> PaymentCreateResponse</code>
- <code title="get /payments/{payment_id}">client.payments.<a href="./src/resources/payments.ts">retrieve</a>(paymentID) -> Payment</code>
- <code title="get /payments/{payment_id}/line-items">client.payments.<a href="./src/resources/payments.ts">retrieveLineItems</a>(paymentID, { ...params }) -> PaymentRetrieveLineItemsResponse</code>
- <code title="post /payments/{payment_id}/retry">client.payments.<a href="./src/resources/payments.ts">retry</a>(paymentID) -> ManualRetry</code>
- <code title="post /payments/{payment_id}/cancel">client.payments.<a href="./src/resources/payments.ts">cancel</a>(paymentID) -> Payment</code>
- <code title="get /payments/{payment_id}/retry">client.payments.<a href="./src/resources/payments.ts">retrieveRetryState</a>(paymentID) -> ManualRetryState</code>

# Subscriptions

Types:

- <code><a href="./src/resources/subscriptions.ts">AddonCartResponseItem</a></code>
- <code><a href="./src/resources/subscriptions.ts">AttachAddon</a></code>
- <code><a href="./src/resources/subscriptions.ts">CancellationFeedback</a></code>
- <code><a href="./src/resources/subscriptions.ts">CreditEntitlementCartResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">FuturePayment</a></code>
- <code><a href="./src/resources/subscriptions.ts">MeterCartResponseItem</a></code>
- <code><a href="./src/resources/subscriptions.ts">MeterCreditEntitlementCartResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">OnDemandSubscription</a></code>
- <code><a href="./src/resources/subscriptions.ts">ScheduledPlanChange</a></code>
- <code><a href="./src/resources/subscriptions.ts">Subscription</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionCancelledBy</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionStatus</a></code>
- <code><a href="./src/resources/subscriptions.ts">TimeInterval</a></code>
- <code><a href="./src/resources/subscriptions.ts">UpdateSubscriptionPlanReq</a></code>
- <code><a href="./src/resources/subscriptions.ts">UsageThresholdFailureAction</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionCreateResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionListResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionChangePlanResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionChargeResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionPreviewChangePlanResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionRetrieveCreditUsageResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionRetrieveUsageHistoryResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionStartTrialResponse</a></code>
- <code><a href="./src/resources/subscriptions.ts">SubscriptionUpdatePaymentMethodResponse</a></code>

Methods:

- <code title="get /subscriptions">client.subscriptions.<a href="./src/resources/subscriptions.ts">list</a>({ ...params }) -> SubscriptionListResponsesDefaultPageNumberPagination</code>
- <code title="post /subscriptions">client.subscriptions.<a href="./src/resources/subscriptions.ts">create</a>({ ...params }) -> SubscriptionCreateResponse</code>
- <code title="get /subscriptions/{subscription_id}">client.subscriptions.<a href="./src/resources/subscriptions.ts">retrieve</a>(subscriptionID, { ...params }) -> Subscription</code>
- <code title="patch /subscriptions/{subscription_id}">client.subscriptions.<a href="./src/resources/subscriptions.ts">update</a>(subscriptionID, { ...params }) -> Subscription</code>
- <code title="post /subscriptions/{subscription_id}/charge">client.subscriptions.<a href="./src/resources/subscriptions.ts">charge</a>(subscriptionID, { ...params }) -> SubscriptionChargeResponse</code>
- <code title="post /subscriptions/{subscription_id}/change-plan">client.subscriptions.<a href="./src/resources/subscriptions.ts">changePlan</a>(subscriptionID, { ...params }) -> SubscriptionChangePlanResponse</code>
- <code title="get /subscriptions/{subscription_id}/usage-history">client.subscriptions.<a href="./src/resources/subscriptions.ts">retrieveUsageHistory</a>(subscriptionID, { ...params }) -> SubscriptionRetrieveUsageHistoryResponsesDefaultPageNumberPagination</code>
- <code title="post /subscriptions/{subscription_id}/update-payment-method">client.subscriptions.<a href="./src/resources/subscriptions.ts">updatePaymentMethod</a>(subscriptionID, { ...params }) -> SubscriptionUpdatePaymentMethodResponse</code>
- <code title="post /subscriptions/{subscription_id}/change-plan/preview">client.subscriptions.<a href="./src/resources/subscriptions.ts">previewChangePlan</a>(subscriptionID, { ...params }) -> SubscriptionPreviewChangePlanResponse</code>
- <code title="get /subscriptions/{subscription_id}/credit-usage">client.subscriptions.<a href="./src/resources/subscriptions.ts">retrieveCreditUsage</a>(subscriptionID) -> SubscriptionRetrieveCreditUsageResponse</code>
- <code title="delete /subscriptions/{subscription_id}/change-plan/scheduled">client.subscriptions.<a href="./src/resources/subscriptions.ts">cancelChangePlan</a>(subscriptionID) -> void</code>
- <code title="get /subscriptions/{subscription_id}/upcoming-invoice">client.subscriptions.<a href="./src/resources/subscriptions.ts">retrieveUpcomingInvoice</a>(subscriptionID) -> Invoice</code>
- <code title="post /billing/subscriptions">client.subscriptions.<a href="./src/resources/subscriptions.ts">startTrial</a>({ ...params }) -> SubscriptionStartTrialResponse</code>

# Invoices

Types:

- <code><a href="./src/resources/invoices/invoices.ts">CollectionMethod</a></code>
- <code><a href="./src/resources/invoices/invoices.ts">DunningState</a></code>
- <code><a href="./src/resources/invoices/invoices.ts">Invoice</a></code>
- <code><a href="./src/resources/invoices/invoices.ts">InvoiceEvent</a></code>
- <code><a href="./src/resources/invoices/invoices.ts">InvoiceLine</a></code>
- <code><a href="./src/resources/invoices/invoices.ts">InvoiceStatus</a></code>
- <code><a href="./src/resources/invoices/invoices.ts">InvoiceCreateHostedLinkResponse</a></code>
- <code><a href="./src/resources/invoices/invoices.ts">InvoiceListEventsResponse</a></code>

Methods:

- <code title="get /billing/invoices">client.invoices.<a href="./src/resources/invoices/invoices.ts">list</a>({ ...params }) -> InvoicesDefaultPageNumberPagination</code>
- <code title="post /billing/invoices">client.invoices.<a href="./src/resources/invoices/invoices.ts">create</a>({ ...params }) -> Invoice</code>
- <code title="get /billing/invoices/{invoice_id}">client.invoices.<a href="./src/resources/invoices/invoices.ts">retrieve</a>(invoiceID) -> Invoice</code>
- <code title="patch /billing/invoices/{invoice_id}">client.invoices.<a href="./src/resources/invoices/invoices.ts">update</a>(invoiceID, { ...params }) -> Invoice</code>
- <code title="delete /billing/invoices/{invoice_id}">client.invoices.<a href="./src/resources/invoices/invoices.ts">delete</a>(invoiceID, { ...params }) -> void</code>
- <code title="post /billing/invoices/preview">client.invoices.<a href="./src/resources/invoices/invoices.ts">preview</a>({ ...params }) -> Response</code>
- <code title="get /billing/invoices/{invoice_id}/preview">client.invoices.<a href="./src/resources/invoices/invoices.ts">previewExisting</a>(invoiceID, { ...params }) -> Response</code>
- <code title="post /billing/invoices/{invoice_id}/finalize">client.invoices.<a href="./src/resources/invoices/invoices.ts">finalize</a>(invoiceID, { ...params }) -> Invoice</code>
- <code title="post /billing/invoices/{invoice_id}/send">client.invoices.<a href="./src/resources/invoices/invoices.ts">send</a>(invoiceID, { ...params }) -> Invoice</code>
- <code title="post /billing/invoices/{invoice_id}/void">client.invoices.<a href="./src/resources/invoices/invoices.ts">void</a>(invoiceID, { ...params }) -> Invoice</code>
- <code title="post /billing/invoices/{invoice_id}/retry">client.invoices.<a href="./src/resources/invoices/invoices.ts">retry</a>(invoiceID, { ...params }) -> Invoice</code>
- <code title="post /billing/invoices/{invoice_id}/duplicate">client.invoices.<a href="./src/resources/invoices/invoices.ts">duplicate</a>(invoiceID) -> Invoice</code>
- <code title="post /billing/invoices/{invoice_id}/mark-uncollectable">client.invoices.<a href="./src/resources/invoices/invoices.ts">markUncollectable</a>(invoiceID, { ...params }) -> Invoice</code>
- <code title="post /billing/invoices/{invoice_id}/notes">client.invoices.<a href="./src/resources/invoices/invoices.ts">addNote</a>(invoiceID, { ...params }) -> Invoice</code>
- <code title="get /billing/invoices/{invoice_id}/events">client.invoices.<a href="./src/resources/invoices/invoices.ts">listEvents</a>(invoiceID) -> InvoiceListEventsResponse</code>
- <code title="post /billing/invoices/{invoice_id}/hosted-link">client.invoices.<a href="./src/resources/invoices/invoices.ts">createHostedLink</a>(invoiceID) -> InvoiceCreateHostedLinkResponse</code>
- <code title="post /billing/invoices/{invoice_id}/dunning">client.invoices.<a href="./src/resources/invoices/invoices.ts">updateDunning</a>(invoiceID, { ...params }) -> Invoice</code>

## Payments

Methods:

- <code title="get /invoices/payments/{payment_id}">client.invoices.payments.<a href="./src/resources/invoices/payments.ts">retrieve</a>(paymentID, { ...params }) -> Response</code>
- <code title="get /invoices/refunds/{refund_id}">client.invoices.payments.<a href="./src/resources/invoices/payments.ts">retrieveRefund</a>(refundID, { ...params }) -> Response</code>
- <code title="get /invoices/payouts/{payout_id}">client.invoices.payments.<a href="./src/resources/invoices/payments.ts">retrievePayout</a>(payoutID, { ...params }) -> Response</code>

# Licenses

Types:

- <code><a href="./src/resources/licenses.ts">LicenseActivateResponse</a></code>
- <code><a href="./src/resources/licenses.ts">LicenseValidateResponse</a></code>

Methods:

- <code title="post /licenses/activate">client.licenses.<a href="./src/resources/licenses.ts">activate</a>({ ...params }) -> LicenseActivateResponse</code>
- <code title="post /licenses/deactivate">client.licenses.<a href="./src/resources/licenses.ts">deactivate</a>({ ...params }) -> void</code>
- <code title="post /licenses/validate">client.licenses.<a href="./src/resources/licenses.ts">validate</a>({ ...params }) -> LicenseValidateResponse</code>

# LicenseKeys

Types:

- <code><a href="./src/resources/license-keys.ts">LicenseKey</a></code>
- <code><a href="./src/resources/license-keys.ts">LicenseKeyStatus</a></code>

Methods:

- <code title="get /license_keys">client.licenseKeys.<a href="./src/resources/license-keys.ts">list</a>({ ...params }) -> LicenseKeysDefaultPageNumberPagination</code>
- <code title="get /license_keys/{id}">client.licenseKeys.<a href="./src/resources/license-keys.ts">retrieve</a>(id) -> LicenseKey</code>
- <code title="patch /license_keys/{id}">client.licenseKeys.<a href="./src/resources/license-keys.ts">update</a>(id, { ...params }) -> LicenseKey</code>
- <code title="post /license_keys">client.licenseKeys.<a href="./src/resources/license-keys.ts">create</a>({ ...params }) -> LicenseKey</code>

# LicenseKeyInstances

Types:

- <code><a href="./src/resources/license-key-instances.ts">LicenseKeyInstance</a></code>

Methods:

- <code title="get /license_key_instances">client.licenseKeyInstances.<a href="./src/resources/license-key-instances.ts">list</a>({ ...params }) -> LicenseKeyInstancesDefaultPageNumberPagination</code>
- <code title="get /license_key_instances/{id}">client.licenseKeyInstances.<a href="./src/resources/license-key-instances.ts">retrieve</a>(id) -> LicenseKeyInstance</code>
- <code title="patch /license_key_instances/{id}">client.licenseKeyInstances.<a href="./src/resources/license-key-instances.ts">update</a>(id, { ...params }) -> LicenseKeyInstance</code>

# Customers

Types:

- <code><a href="./src/resources/customers/customers.ts">Customer</a></code>
- <code><a href="./src/resources/customers/customers.ts">CustomerPortalSession</a></code>
- <code><a href="./src/resources/customers/customers.ts">CustomerListCreditEntitlementsResponse</a></code>
- <code><a href="./src/resources/customers/customers.ts">CustomerListEntitlementsResponse</a></code>
- <code><a href="./src/resources/customers/customers.ts">CustomerRetrievePaymentMethodsResponse</a></code>

Methods:

- <code title="get /customers">client.customers.<a href="./src/resources/customers/customers.ts">list</a>({ ...params }) -> CustomersDefaultPageNumberPagination</code>
- <code title="get /customers/{customer_id}">client.customers.<a href="./src/resources/customers/customers.ts">retrieve</a>(customerID) -> Customer</code>
- <code title="post /customers">client.customers.<a href="./src/resources/customers/customers.ts">create</a>({ ...params }) -> Customer</code>
- <code title="patch /customers/{customer_id}">client.customers.<a href="./src/resources/customers/customers.ts">update</a>(customerID, { ...params }) -> Customer</code>
- <code title="get /customers/{customer_id}/payment-methods">client.customers.<a href="./src/resources/customers/customers.ts">retrievePaymentMethods</a>(customerID, { ...params }) -> CustomerRetrievePaymentMethodsResponse</code>
- <code title="get /customers/{customer_id}/credit-entitlements">client.customers.<a href="./src/resources/customers/customers.ts">listCreditEntitlements</a>(customerID) -> CustomerListCreditEntitlementsResponse</code>
- <code title="delete /customers/{customer_id}/payment-methods/{payment_method_id}">client.customers.<a href="./src/resources/customers/customers.ts">deletePaymentMethod</a>(paymentMethodID, { ...params }) -> void</code>
- <code title="get /customers/{customer_id}/entitlements">client.customers.<a href="./src/resources/customers/customers.ts">listEntitlements</a>(customerID) -> CustomerListEntitlementsResponse</code>
- <code title="get /customers/{customer_id}/entitlement-grants">client.customers.<a href="./src/resources/customers/customers.ts">listEntitlementGrants</a>(customerID, { ...params }) -> EntitlementGrantsDefaultPageNumberPagination</code>

## CustomerPortal

Methods:

- <code title="post /customers/{customer_id}/customer-portal/session">client.customers.customerPortal.<a href="./src/resources/customers/customer-portal.ts">create</a>(customerID, { ...params }) -> CustomerPortalSession</code>

## Wallets

Types:

- <code><a href="./src/resources/customers/wallets/wallets.ts">CustomerWallet</a></code>
- <code><a href="./src/resources/customers/wallets/wallets.ts">WalletListResponse</a></code>

Methods:

- <code title="get /customers/{customer_id}/wallets">client.customers.wallets.<a href="./src/resources/customers/wallets/wallets.ts">list</a>(customerID) -> WalletListResponse</code>

### LedgerEntries

Types:

- <code><a href="./src/resources/customers/wallets/ledger-entries.ts">CustomerWalletTransaction</a></code>

Methods:

- <code title="get /customers/{customer_id}/wallets/ledger-entries">client.customers.wallets.ledgerEntries.<a href="./src/resources/customers/wallets/ledger-entries.ts">list</a>(customerID, { ...params }) -> CustomerWalletTransactionsDefaultPageNumberPagination</code>
- <code title="post /customers/{customer_id}/wallets/ledger-entries">client.customers.wallets.ledgerEntries.<a href="./src/resources/customers/wallets/ledger-entries.ts">create</a>(customerID, { ...params }) -> CustomerWallet</code>

## Emails

Types:

- <code><a href="./src/resources/customers/emails.ts">EmailBody</a></code>
- <code><a href="./src/resources/customers/emails.ts">EmailFailureCode</a></code>
- <code><a href="./src/resources/customers/emails.ts">EmailLogItem</a></code>
- <code><a href="./src/resources/customers/emails.ts">EmailLogStatus</a></code>
- <code><a href="./src/resources/customers/emails.ts">EmailPolicies</a></code>

Methods:

- <code title="get /customers/{customer_id}/emails">client.customers.emails.<a href="./src/resources/customers/emails.ts">list</a>(customerID, { ...params }) -> EmailLogItemsDefaultPageNumberPagination</code>
- <code title="get /customers/{customer_id}/emails/{email_log_id}/body">client.customers.emails.<a href="./src/resources/customers/emails.ts">retrieveBody</a>(emailLogID, { ...params }) -> EmailBody</code>

# Blocklist

## Customers

Types:

- <code><a href="./src/resources/blocklist/customers/customers.ts">BlockByCustomerID</a></code>
- <code><a href="./src/resources/blocklist/customers/customers.ts">BlockByEmail</a></code>
- <code><a href="./src/resources/blocklist/customers/customers.ts">BlockIdentifier</a></code>
- <code><a href="./src/resources/blocklist/customers/customers.ts">BlockedCustomer</a></code>
- <code><a href="./src/resources/blocklist/customers/customers.ts">BlockedCustomerSource</a></code>
- <code><a href="./src/resources/blocklist/customers/customers.ts">CreateBlockedCustomerRequest</a></code>

Methods:

- <code title="get /blocklist/customers">client.blocklist.customers.<a href="./src/resources/blocklist/customers/customers.ts">list</a>({ ...params }) -> BlockedCustomersDefaultPageNumberPagination</code>
- <code title="post /blocklist/customers">client.blocklist.customers.<a href="./src/resources/blocklist/customers/customers.ts">create</a>({ ...params }) -> BlockedCustomer</code>
- <code title="get /blocklist/customers/{entry_id}">client.blocklist.customers.<a href="./src/resources/blocklist/customers/customers.ts">retrieve</a>(entryID) -> BlockedCustomer</code>
- <code title="delete /blocklist/customers/{entry_id}">client.blocklist.customers.<a href="./src/resources/blocklist/customers/customers.ts">delete</a>(entryID) -> void</code>

### Notes

Types:

- <code><a href="./src/resources/blocklist/customers/notes.ts">BlockedCustomerNote</a></code>
- <code><a href="./src/resources/blocklist/customers/notes.ts">NoteRequest</a></code>

Methods:

- <code title="post /blocklist/customers/{entry_id}/notes">client.blocklist.customers.notes.<a href="./src/resources/blocklist/customers/notes.ts">create</a>(entryID, { ...params }) -> BlockedCustomerNote</code>
- <code title="patch /blocklist/customers/{entry_id}/notes/{note_id}">client.blocklist.customers.notes.<a href="./src/resources/blocklist/customers/notes.ts">update</a>(noteID, { ...params }) -> BlockedCustomerNote</code>

# Refunds

Types:

- <code><a href="./src/resources/refunds.ts">Refund</a></code>
- <code><a href="./src/resources/refunds.ts">RefundNetworkReferenceType</a></code>
- <code><a href="./src/resources/refunds.ts">RefundStatus</a></code>

Methods:

- <code title="get /refunds">client.refunds.<a href="./src/resources/refunds.ts">list</a>({ ...params }) -> RefundListItemsDefaultPageNumberPagination</code>
- <code title="post /refunds">client.refunds.<a href="./src/resources/refunds.ts">create</a>({ ...params }) -> Refund</code>
- <code title="get /refunds/{refund_id}">client.refunds.<a href="./src/resources/refunds.ts">retrieve</a>(refundID) -> Refund</code>

# Disputes

Types:

- <code><a href="./src/resources/disputes/disputes.ts">Dispute</a></code>
- <code><a href="./src/resources/disputes/disputes.ts">DisputeStage</a></code>
- <code><a href="./src/resources/disputes/disputes.ts">DisputeStatus</a></code>
- <code><a href="./src/resources/disputes/disputes.ts">GetDispute</a></code>
- <code><a href="./src/resources/disputes/disputes.ts">DisputeListResponse</a></code>

Methods:

- <code title="get /disputes">client.disputes.<a href="./src/resources/disputes/disputes.ts">list</a>({ ...params }) -> DisputeListResponsesDefaultPageNumberPagination</code>
- <code title="get /disputes/{dispute_id}">client.disputes.<a href="./src/resources/disputes/disputes.ts">retrieve</a>(disputeID) -> GetDispute</code>
- <code title="post /disputes/{dispute_id}/accept">client.disputes.<a href="./src/resources/disputes/disputes.ts">accept</a>(disputeID) -> GetDispute</code>
- <code title="post /disputes/{dispute_id}/challenge">client.disputes.<a href="./src/resources/disputes/disputes.ts">challenge</a>(disputeID, { ...params }) -> GetDispute</code>

## Evidences

Types:

- <code><a href="./src/resources/disputes/evidences.ts">DisputeEvidence</a></code>
- <code><a href="./src/resources/disputes/evidences.ts">DisputeEvidenceFile</a></code>
- <code><a href="./src/resources/disputes/evidences.ts">EvidenceFileInput</a></code>
- <code><a href="./src/resources/disputes/evidences.ts">EvidenceFileType</a></code>

Methods:

- <code title="get /disputes/{dispute_id}/evidences">client.disputes.evidences.<a href="./src/resources/disputes/evidences.ts">list</a>(disputeID, { ...params }) -> DisputeEvidencesDefaultPageNumberPagination</code>
- <code title="get /disputes/{dispute_id}/evidences/{evidence_id}">client.disputes.evidences.<a href="./src/resources/disputes/evidences.ts">retrieve</a>(evidenceID, { ...params }) -> DisputeEvidence</code>

## EvidenceFiles

Types:

- <code><a href="./src/resources/disputes/evidence-files.ts">EvidenceFileUpload</a></code>

Methods:

- <code title="post /disputes/{dispute_id}/evidence-files">client.disputes.evidenceFiles.<a href="./src/resources/disputes/evidence-files.ts">create</a>(disputeID) -> EvidenceFileUpload</code>

# Payouts

Types:

- <code><a href="./src/resources/payouts/payouts.ts">PayoutListResponse</a></code>

Methods:

- <code title="get /payouts">client.payouts.<a href="./src/resources/payouts/payouts.ts">list</a>({ ...params }) -> PayoutListResponsesDefaultPageNumberPagination</code>

## Breakup

Types:

- <code><a href="./src/resources/payouts/breakup/breakup.ts">BreakupRetrieveResponse</a></code>

Methods:

- <code title="get /payouts/{payout_id}/breakup">client.payouts.breakup.<a href="./src/resources/payouts/breakup/breakup.ts">retrieve</a>(payoutID) -> BreakupRetrieveResponse</code>

### Details

Types:

- <code><a href="./src/resources/payouts/breakup/details.ts">DetailListResponse</a></code>

Methods:

- <code title="get /payouts/{payout_id}/breakup/details">client.payouts.breakup.details.<a href="./src/resources/payouts/breakup/details.ts">list</a>(payoutID, { ...params }) -> DetailListResponsesDefaultPageNumberPagination</code>
- <code title="get /payouts/{payout_id}/breakup/details/csv">client.payouts.breakup.details.<a href="./src/resources/payouts/breakup/details.ts">downloadCsv</a>(payoutID) -> void</code>
- <code title="get /payouts/{payout_id}/breakup/details/xlsx">client.payouts.breakup.details.<a href="./src/resources/payouts/breakup/details.ts">downloadXlsx</a>(payoutID) -> Response</code>

# Products

Types:

- <code><a href="./src/resources/products/products.ts">AddMeterToPrice</a></code>
- <code><a href="./src/resources/products/products.ts">AttachCreditEntitlement</a></code>
- <code><a href="./src/resources/products/products.ts">AttachProductEntitlement</a></code>
- <code><a href="./src/resources/products/products.ts">CbbProrationBehavior</a></code>
- <code><a href="./src/resources/products/products.ts">CreditEntitlementMappingResponse</a></code>
- <code><a href="./src/resources/products/products.ts">DigitalProductDelivery</a></code>
- <code><a href="./src/resources/products/products.ts">DigitalProductDeliveryFile</a></code>
- <code><a href="./src/resources/products/products.ts">LicenseKeyDuration</a></code>
- <code><a href="./src/resources/products/products.ts">Price</a></code>
- <code><a href="./src/resources/products/products.ts">Product</a></code>
- <code><a href="./src/resources/products/products.ts">ProductEntitlementSummary</a></code>
- <code><a href="./src/resources/products/products.ts">ProductListResponse</a></code>
- <code><a href="./src/resources/products/products.ts">ProductUpdateFilesResponse</a></code>

Methods:

- <code title="get /products">client.products.<a href="./src/resources/products/products.ts">list</a>({ ...params }) -> ProductListResponsesDefaultPageNumberPagination</code>
- <code title="post /products">client.products.<a href="./src/resources/products/products.ts">create</a>({ ...params }) -> Product</code>
- <code title="get /products/{id}">client.products.<a href="./src/resources/products/products.ts">retrieve</a>(id, { ...params }) -> Product</code>
- <code title="patch /products/{id}">client.products.<a href="./src/resources/products/products.ts">update</a>(id, { ...params }) -> void</code>
- <code title="delete /products/{id}">client.products.<a href="./src/resources/products/products.ts">archive</a>(id) -> void</code>
- <code title="post /products/{id}/unarchive">client.products.<a href="./src/resources/products/products.ts">unarchive</a>(id) -> void</code>
- <code title="put /products/{id}/files">client.products.<a href="./src/resources/products/products.ts">updateFiles</a>(id, { ...params }) -> ProductUpdateFilesResponse</code>

## Translations

Types:

- <code><a href="./src/resources/products/translations.ts">ProductTranslation</a></code>
- <code><a href="./src/resources/products/translations.ts">ProductTranslationsListResponse</a></code>

Methods:

- <code title="get /products/{id}/translations">client.products.translations.<a href="./src/resources/products/translations.ts">list</a>(id, { ...params }) -> ProductTranslationsListResponse</code>
- <code title="put /products/{id}/translations/{locale}">client.products.translations.<a href="./src/resources/products/translations.ts">update</a>(locale, { ...params }) -> ProductTranslation</code>
- <code title="delete /products/{id}/translations/{locale}">client.products.translations.<a href="./src/resources/products/translations.ts">delete</a>(locale, { ...params }) -> void</code>

## Images

Types:

- <code><a href="./src/resources/products/images.ts">ImageUpdateResponse</a></code>

Methods:

- <code title="put /products/{id}/images">client.products.images.<a href="./src/resources/products/images.ts">update</a>(id, { ...params }) -> ImageUpdateResponse</code>

## ShortLinks

Types:

- <code><a href="./src/resources/products/short-links.ts">ShortLinkCreateResponse</a></code>
- <code><a href="./src/resources/products/short-links.ts">ShortLinkListResponse</a></code>

Methods:

- <code title="get /products/short_links">client.products.shortLinks.<a href="./src/resources/products/short-links.ts">list</a>({ ...params }) -> ShortLinkListResponsesDefaultPageNumberPagination</code>
- <code title="post /products/{id}/short_links">client.products.shortLinks.<a href="./src/resources/products/short-links.ts">create</a>(id, { ...params }) -> ShortLinkCreateResponse</code>

## LocalizedPrices

Types:

- <code><a href="./src/resources/products/localized-prices.ts">ListLocalizedPricesResponse</a></code>
- <code><a href="./src/resources/products/localized-prices.ts">LocalizedPrice</a></code>
- <code><a href="./src/resources/products/localized-prices.ts">PricingMode</a></code>

Methods:

- <code title="get /products/{product_id}/localized-prices">client.products.localizedPrices.<a href="./src/resources/products/localized-prices.ts">list</a>(productID) -> ListLocalizedPricesResponse</code>
- <code title="post /products/{product_id}/localized-prices">client.products.localizedPrices.<a href="./src/resources/products/localized-prices.ts">create</a>(productID, { ...params }) -> LocalizedPrice</code>
- <code title="get /products/{product_id}/localized-prices/{id}">client.products.localizedPrices.<a href="./src/resources/products/localized-prices.ts">retrieve</a>(id, { ...params }) -> LocalizedPrice</code>
- <code title="patch /products/{product_id}/localized-prices/{id}">client.products.localizedPrices.<a href="./src/resources/products/localized-prices.ts">update</a>(id, { ...params }) -> LocalizedPrice</code>
- <code title="delete /products/{product_id}/localized-prices/{id}">client.products.localizedPrices.<a href="./src/resources/products/localized-prices.ts">archive</a>(id, { ...params }) -> void</code>

# Misc

Types:

- <code><a href="./src/resources/misc.ts">CountryCode</a></code>
- <code><a href="./src/resources/misc.ts">Currency</a></code>
- <code><a href="./src/resources/misc.ts">FeeAmount</a></code>
- <code><a href="./src/resources/misc.ts">Locale</a></code>
- <code><a href="./src/resources/misc.ts">LocaleInfo</a></code>
- <code><a href="./src/resources/misc.ts">Metadata</a></code>
- <code><a href="./src/resources/misc.ts">TaxCategory</a></code>
- <code><a href="./src/resources/misc.ts">Translation</a></code>
- <code><a href="./src/resources/misc.ts">TranslationsListResponse</a></code>
- <code><a href="./src/resources/misc.ts">MiscListLocalesResponse</a></code>
- <code><a href="./src/resources/misc.ts">MiscListSupportedCountriesResponse</a></code>

Methods:

- <code title="get /checkout/supported_countries">client.misc.<a href="./src/resources/misc.ts">listSupportedCountries</a>() -> MiscListSupportedCountriesResponse</code>
- <code title="get /locales">client.misc.<a href="./src/resources/misc.ts">listLocales</a>() -> MiscListLocalesResponse</code>

# Discounts

Types:

- <code><a href="./src/resources/discounts.ts">Discount</a></code>
- <code><a href="./src/resources/discounts.ts">DiscountDetail</a></code>
- <code><a href="./src/resources/discounts.ts">DiscountType</a></code>
- <code><a href="./src/resources/discounts.ts">DiscountRetrieveReservationsResponse</a></code>

Methods:

- <code title="get /discounts">client.discounts.<a href="./src/resources/discounts.ts">list</a>({ ...params }) -> DiscountsDefaultPageNumberPagination</code>
- <code title="post /discounts">client.discounts.<a href="./src/resources/discounts.ts">create</a>({ ...params }) -> Discount</code>
- <code title="get /discounts/{discount_id}">client.discounts.<a href="./src/resources/discounts.ts">retrieve</a>(discountID) -> Discount</code>
- <code title="delete /discounts/{discount_id}">client.discounts.<a href="./src/resources/discounts.ts">delete</a>(discountID) -> void</code>
- <code title="patch /discounts/{discount_id}">client.discounts.<a href="./src/resources/discounts.ts">update</a>(discountID, { ...params }) -> Discount</code>
- <code title="get /discounts/code/{code}">client.discounts.<a href="./src/resources/discounts.ts">retrieveByCode</a>(code) -> Discount</code>
- <code title="get /discounts/{discount_id}/reservations">client.discounts.<a href="./src/resources/discounts.ts">retrieveReservations</a>(discountID) -> DiscountRetrieveReservationsResponse</code>

# UpsellFunnels

Types:

- <code><a href="./src/resources/upsell-funnels.ts">UpsellDraftOffer</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellFunnel</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellFunnelDraft</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellFunnelListItem</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellFunnelStatus</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellFunnelTrigger</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellFunnelVersion</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellLiveCollection</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellLiveProduct</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellOffer</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellOfferAddon</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellOfferCondition</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellOfferKind</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellProductOptions</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellReport</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellReportEdge</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellReportOffer</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellReportRevenue</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellTriggerScope</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellTriggerSummary</a></code>
- <code><a href="./src/resources/upsell-funnels.ts">UpsellUpgradeProduct</a></code>

Methods:

- <code title="get /upsell-funnels">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">list</a>({ ...params }) -> UpsellFunnelListItemsDefaultPageNumberPagination</code>
- <code title="post /upsell-funnels">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">create</a>({ ...params }) -> UpsellFunnel</code>
- <code title="get /upsell-funnels/{id}">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">retrieve</a>(id) -> UpsellFunnel</code>
- <code title="patch /upsell-funnels/{id}">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">update</a>(id, { ...params }) -> UpsellFunnel</code>
- <code title="put /upsell-funnels/{id}/draft">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">updateDraft</a>(id, { ...params }) -> UpsellFunnel</code>
- <code title="post /upsell-funnels/{id}/publish">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">publish</a>(id) -> UpsellFunnel</code>
- <code title="post /upsell-funnels/{id}/unpublish">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">unpublish</a>(id) -> UpsellFunnel</code>
- <code title="post /upsell-funnels/{id}/archive">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">archive</a>(id) -> UpsellFunnel</code>
- <code title="post /upsell-funnels/{id}/restore">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">restore</a>(id) -> UpsellFunnel</code>
- <code title="get /upsell-funnels/{id}/report">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">retrieveReport</a>(id, { ...params }) -> UpsellReport</code>
- <code title="get /upsell-funnels/product-options">client.upsellFunnels.<a href="./src/resources/upsell-funnels.ts">retrieveProductOptions</a>({ ...params }) -> UpsellProductOptions</code>

# UpsellJourneys

Types:

- <code><a href="./src/resources/upsell-journeys.ts">UpsellJourney</a></code>
- <code><a href="./src/resources/upsell-journeys.ts">UpsellJourneyStatus</a></code>
- <code><a href="./src/resources/upsell-journeys.ts">UpsellJourneyStep</a></code>
- <code><a href="./src/resources/upsell-journeys.ts">UpsellPayMode</a></code>
- <code><a href="./src/resources/upsell-journeys.ts">UpsellStepOutcome</a></code>

Methods:

- <code title="get /upsell-journeys/{id}">client.upsellJourneys.<a href="./src/resources/upsell-journeys.ts">retrieve</a>(id) -> UpsellJourney</code>

# Addons

Types:

- <code><a href="./src/resources/addons/addons.ts">AddonPriceTier</a></code>
- <code><a href="./src/resources/addons/addons.ts">AddonPricingModel</a></code>
- <code><a href="./src/resources/addons/addons.ts">AddonResponse</a></code>
- <code><a href="./src/resources/addons/addons.ts">AddonTrialBilling</a></code>
- <code><a href="./src/resources/addons/addons.ts">PriceBreakdown</a></code>
- <code><a href="./src/resources/addons/addons.ts">AddonUpdateImagesResponse</a></code>

Methods:

- <code title="get /addons">client.addons.<a href="./src/resources/addons/addons.ts">list</a>({ ...params }) -> AddonResponsesDefaultPageNumberPagination</code>
- <code title="post /addons">client.addons.<a href="./src/resources/addons/addons.ts">create</a>({ ...params }) -> AddonResponse</code>
- <code title="get /addons/{id}">client.addons.<a href="./src/resources/addons/addons.ts">retrieve</a>(id, { ...params }) -> AddonResponse</code>
- <code title="patch /addons/{id}">client.addons.<a href="./src/resources/addons/addons.ts">update</a>(id, { ...params }) -> AddonResponse</code>
- <code title="put /addons/{id}/images">client.addons.<a href="./src/resources/addons/addons.ts">updateImages</a>(id) -> AddonUpdateImagesResponse</code>
- <code title="delete /addons/{id}">client.addons.<a href="./src/resources/addons/addons.ts">delete</a>(id) -> void</code>
- <code title="post /addons/{id}/unarchive">client.addons.<a href="./src/resources/addons/addons.ts">unarchive</a>(id) -> void</code>

## Translations

Methods:

- <code title="get /addons/{id}/translations">client.addons.translations.<a href="./src/resources/addons/translations.ts">list</a>(id, { ...params }) -> TranslationsListResponse</code>
- <code title="put /addons/{id}/translations/{locale}">client.addons.translations.<a href="./src/resources/addons/translations.ts">update</a>(locale, { ...params }) -> Translation</code>
- <code title="delete /addons/{id}/translations/{locale}">client.addons.translations.<a href="./src/resources/addons/translations.ts">delete</a>(locale, { ...params }) -> void</code>

# Brands

Types:

- <code><a href="./src/resources/brands/brands.ts">Brand</a></code>
- <code><a href="./src/resources/brands/brands.ts">BrandListResponse</a></code>
- <code><a href="./src/resources/brands/brands.ts">BrandArchiveResponse</a></code>
- <code><a href="./src/resources/brands/brands.ts">BrandUpdateImagesResponse</a></code>

Methods:

- <code title="get /brands">client.brands.<a href="./src/resources/brands/brands.ts">list</a>({ ...params }) -> BrandListResponse</code>
- <code title="post /brands">client.brands.<a href="./src/resources/brands/brands.ts">create</a>({ ...params }) -> Brand</code>
- <code title="get /brands/{id}">client.brands.<a href="./src/resources/brands/brands.ts">retrieve</a>(id) -> Brand</code>
- <code title="patch /brands/{id}">client.brands.<a href="./src/resources/brands/brands.ts">update</a>(id, { ...params }) -> Brand</code>
- <code title="put /brands/{id}/images">client.brands.<a href="./src/resources/brands/brands.ts">updateImages</a>(id) -> BrandUpdateImagesResponse</code>
- <code title="post /brands/{id}/archive">client.brands.<a href="./src/resources/brands/brands.ts">archive</a>(id, { ...params }) -> BrandArchiveResponse</code>

## Policies

Types:

- <code><a href="./src/resources/brands/policies.ts">BrandPolicies</a></code>

Methods:

- <code title="get /brands/{id}/policies">client.brands.policies.<a href="./src/resources/brands/policies.ts">retrieve</a>(id) -> BrandPolicies</code>
- <code title="put /brands/{id}/policies">client.brands.policies.<a href="./src/resources/brands/policies.ts">update</a>(id, { ...params }) -> BrandPolicies</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookDetails</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookRetrieveSecretResponse</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">AbandonedCheckoutDetectedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">AbandonedCheckoutRecoveredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionBlockedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditAddedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditAutoTopUpFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditAutoTopUpSucceededWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditBalanceLowWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditDeductedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditManualAdjustmentWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditOverageChargedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditOverageResetWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditRolledOverWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditRolloverForfeitedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CustomerCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CustomerUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DiscountCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DiscountDeletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DiscountUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeAcceptedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeCancelledWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeChallengedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeLostWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeOpenedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeWonWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DunningRecoveredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DunningStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantDeliveredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantRevokedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceFinalizedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceMarkedUncollectableWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoicePaidWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoicePastDueWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoicePaymentFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceReopenedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceSentWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceVoidedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">LicenseKeyCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentCancelledWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentProcessingWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentSucceededWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutInProgressWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutOnHoldWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutSuccessWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">ProductCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">ProductUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">RefundFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">RefundSucceededWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionActiveWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionCancelledWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionOnHoldWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPastDueWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPausedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPaymentMethodInactiveWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPlanChangedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionReactivatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionRenewedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUnpausedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUpcomingResumeWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUpdatePaymentMethodWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">AbandonedCheckoutDetectedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">AbandonedCheckoutRecoveredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionBlockedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CheckoutSessionUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditAddedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditAutoTopUpFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditAutoTopUpSucceededWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditBalanceLowWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditDeductedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditManualAdjustmentWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditOverageChargedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditOverageResetWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditRolledOverWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CreditRolloverForfeitedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CustomerCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">CustomerUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DiscountCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DiscountDeletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DiscountUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeAcceptedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeCancelledWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeChallengedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeLostWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeOpenedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DisputeWonWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DunningRecoveredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">DunningStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantDeliveredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">EntitlementGrantRevokedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceFinalizedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceMarkedUncollectableWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoicePaidWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoicePastDueWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoicePaymentFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceReopenedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceSentWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">InvoiceVoidedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">LicenseKeyCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentCancelledWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentProcessingWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PaymentSucceededWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutInProgressWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutOnHoldWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">PayoutSuccessWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">ProductCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">ProductUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">RefundFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">RefundSucceededWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionActiveWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionCancelledWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionExpiredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionOnHoldWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPastDueWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPausedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPaymentMethodInactiveWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionPlanChangedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionReactivatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionRenewedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUnpausedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUpcomingResumeWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUpdatePaymentMethodWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">SubscriptionUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">UnsafeUnwrapWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">UnwrapWebhookEvent</a></code>

Methods:

- <code title="get /webhooks">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">list</a>({ ...params }) -> WebhookDetailsCursorPagePagination</code>
- <code title="post /webhooks">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">create</a>({ ...params }) -> WebhookDetails</code>
- <code title="get /webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">retrieve</a>(webhookID) -> WebhookDetails</code>
- <code title="delete /webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">delete</a>(webhookID) -> void</code>
- <code title="patch /webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">update</a>(webhookID, { ...params }) -> WebhookDetails</code>
- <code title="get /webhooks/{webhook_id}/secret">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">retrieveSecret</a>(webhookID) -> WebhookRetrieveSecretResponse</code>
- <code>client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">unwrap</a>(body) -> void</code>
- <code>client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">unsafeUnwrap</a>(body) -> void</code>

## Headers

Types:

- <code><a href="./src/resources/webhooks/headers.ts">HeaderRetrieveResponse</a></code>

Methods:

- <code title="get /webhooks/{webhook_id}/headers">client.webhooks.headers.<a href="./src/resources/webhooks/headers.ts">retrieve</a>(webhookID) -> HeaderRetrieveResponse</code>
- <code title="patch /webhooks/{webhook_id}/headers">client.webhooks.headers.<a href="./src/resources/webhooks/headers.ts">update</a>(webhookID, { ...params }) -> void</code>

# WebhookEvents

Types:

- <code><a href="./src/resources/webhook-events.ts">WebhookEventType</a></code>
- <code><a href="./src/resources/webhook-events.ts">WebhookPayload</a></code>

# UsageEvents

Types:

- <code><a href="./src/resources/usage-events.ts">Event</a></code>
- <code><a href="./src/resources/usage-events.ts">EventInput</a></code>
- <code><a href="./src/resources/usage-events.ts">UsageEventIngestResponse</a></code>

Methods:

- <code title="post /events/ingest">client.usageEvents.<a href="./src/resources/usage-events.ts">ingest</a>({ ...params }) -> UsageEventIngestResponse</code>
- <code title="get /events">client.usageEvents.<a href="./src/resources/usage-events.ts">list</a>({ ...params }) -> EventsDefaultPageNumberPagination</code>
- <code title="get /events/{event_id}">client.usageEvents.<a href="./src/resources/usage-events.ts">retrieve</a>(eventID) -> Event</code>

# Meters

Types:

- <code><a href="./src/resources/meters/meters.ts">Conjunction</a></code>
- <code><a href="./src/resources/meters/meters.ts">FilterOperator</a></code>
- <code><a href="./src/resources/meters/meters.ts">FilterType</a></code>
- <code><a href="./src/resources/meters/meters.ts">Meter</a></code>
- <code><a href="./src/resources/meters/meters.ts">MeterAggregation</a></code>
- <code><a href="./src/resources/meters/meters.ts">MeterFilter</a></code>

Methods:

- <code title="get /meters">client.meters.<a href="./src/resources/meters/meters.ts">list</a>({ ...params }) -> MetersDefaultPageNumberPagination</code>
- <code title="post /meters">client.meters.<a href="./src/resources/meters/meters.ts">create</a>({ ...params }) -> Meter</code>
- <code title="get /meters/{id}">client.meters.<a href="./src/resources/meters/meters.ts">retrieve</a>(id, { ...params }) -> Meter</code>
- <code title="patch /meters/{id}">client.meters.<a href="./src/resources/meters/meters.ts">update</a>(id, { ...params }) -> Meter</code>
- <code title="delete /meters/{id}">client.meters.<a href="./src/resources/meters/meters.ts">archive</a>(id) -> void</code>
- <code title="post /meters/{id}/unarchive">client.meters.<a href="./src/resources/meters/meters.ts">unarchive</a>(id) -> void</code>

## Translations

Methods:

- <code title="get /meters/{id}/translations">client.meters.translations.<a href="./src/resources/meters/translations.ts">list</a>(id, { ...params }) -> TranslationsListResponse</code>
- <code title="put /meters/{id}/translations/{locale}">client.meters.translations.<a href="./src/resources/meters/translations.ts">update</a>(locale, { ...params }) -> Translation</code>
- <code title="delete /meters/{id}/translations/{locale}">client.meters.translations.<a href="./src/resources/meters/translations.ts">delete</a>(locale, { ...params }) -> void</code>

# Balances

Types:

- <code><a href="./src/resources/balances.ts">BalanceLedgerEntry</a></code>

Methods:

- <code title="get /balances/ledger">client.balances.<a href="./src/resources/balances.ts">retrieveLedger</a>({ ...params }) -> BalanceLedgerEntriesDefaultPageNumberPagination</code>

# CreditEntitlements

Types:

- <code><a href="./src/resources/credit-entitlements/credit-entitlements.ts">AutoTopUpRequest</a></code>
- <code><a href="./src/resources/credit-entitlements/credit-entitlements.ts">AutoTopUpResponse</a></code>
- <code><a href="./src/resources/credit-entitlements/credit-entitlements.ts">CbbOverageBehavior</a></code>
- <code><a href="./src/resources/credit-entitlements/credit-entitlements.ts">CreditEntitlement</a></code>

Methods:

- <code title="get /credit-entitlements">client.creditEntitlements.<a href="./src/resources/credit-entitlements/credit-entitlements.ts">list</a>({ ...params }) -> CreditEntitlementsDefaultPageNumberPagination</code>
- <code title="post /credit-entitlements">client.creditEntitlements.<a href="./src/resources/credit-entitlements/credit-entitlements.ts">create</a>({ ...params }) -> CreditEntitlement</code>
- <code title="get /credit-entitlements/{id}">client.creditEntitlements.<a href="./src/resources/credit-entitlements/credit-entitlements.ts">retrieve</a>(id, { ...params }) -> CreditEntitlement</code>
- <code title="delete /credit-entitlements/{id}">client.creditEntitlements.<a href="./src/resources/credit-entitlements/credit-entitlements.ts">delete</a>(id) -> void</code>
- <code title="patch /credit-entitlements/{id}">client.creditEntitlements.<a href="./src/resources/credit-entitlements/credit-entitlements.ts">update</a>(id, { ...params }) -> void</code>
- <code title="post /credit-entitlements/{id}/undelete">client.creditEntitlements.<a href="./src/resources/credit-entitlements/credit-entitlements.ts">undelete</a>(id) -> void</code>

## Translations

Types:

- <code><a href="./src/resources/credit-entitlements/translations.ts">CreditEntitlementTranslation</a></code>
- <code><a href="./src/resources/credit-entitlements/translations.ts">CreditEntitlementTranslationsListResponse</a></code>

Methods:

- <code title="get /credit-entitlements/{id}/translations">client.creditEntitlements.translations.<a href="./src/resources/credit-entitlements/translations.ts">list</a>(id, { ...params }) -> CreditEntitlementTranslationsListResponse</code>
- <code title="put /credit-entitlements/{id}/translations/{locale}">client.creditEntitlements.translations.<a href="./src/resources/credit-entitlements/translations.ts">update</a>(locale, { ...params }) -> CreditEntitlementTranslation</code>
- <code title="delete /credit-entitlements/{id}/translations/{locale}">client.creditEntitlements.translations.<a href="./src/resources/credit-entitlements/translations.ts">delete</a>(locale, { ...params }) -> void</code>

## Balances

Types:

- <code><a href="./src/resources/credit-entitlements/balances.ts">CreditLedgerEntry</a></code>
- <code><a href="./src/resources/credit-entitlements/balances.ts">CustomerCreditBalance</a></code>
- <code><a href="./src/resources/credit-entitlements/balances.ts">LedgerEntryType</a></code>
- <code><a href="./src/resources/credit-entitlements/balances.ts">BalanceCreateLedgerEntryResponse</a></code>
- <code><a href="./src/resources/credit-entitlements/balances.ts">BalanceListGrantsResponse</a></code>

Methods:

- <code title="get /credit-entitlements/{credit_entitlement_id}/balances">client.creditEntitlements.balances.<a href="./src/resources/credit-entitlements/balances.ts">list</a>(creditEntitlementID, { ...params }) -> CustomerCreditBalancesDefaultPageNumberPagination</code>
- <code title="get /credit-entitlements/{credit_entitlement_id}/balances/{customer_id}">client.creditEntitlements.balances.<a href="./src/resources/credit-entitlements/balances.ts">retrieve</a>(customerID, { ...params }) -> CustomerCreditBalance</code>
- <code title="get /credit-entitlements/{credit_entitlement_id}/balances/{customer_id}/grants">client.creditEntitlements.balances.<a href="./src/resources/credit-entitlements/balances.ts">listGrants</a>(customerID, { ...params }) -> BalanceListGrantsResponsesDefaultPageNumberPagination</code>
- <code title="get /credit-entitlements/{credit_entitlement_id}/balances/{customer_id}/ledger">client.creditEntitlements.balances.<a href="./src/resources/credit-entitlements/balances.ts">listLedger</a>(customerID, { ...params }) -> CreditLedgerEntriesDefaultPageNumberPagination</code>
- <code title="post /credit-entitlements/{credit_entitlement_id}/balances/{customer_id}/ledger-entries">client.creditEntitlements.balances.<a href="./src/resources/credit-entitlements/balances.ts">createLedgerEntry</a>(customerID, { ...params }) -> BalanceCreateLedgerEntryResponse</code>

# Entitlements

Types:

- <code><a href="./src/resources/entitlements/entitlements.ts">Entitlement</a></code>
- <code><a href="./src/resources/entitlements/entitlements.ts">EntitlementIntegrationType</a></code>
- <code><a href="./src/resources/entitlements/entitlements.ts">Feature</a></code>
- <code><a href="./src/resources/entitlements/entitlements.ts">FeatureType</a></code>
- <code><a href="./src/resources/entitlements/entitlements.ts">GitHubPermission</a></code>
- <code><a href="./src/resources/entitlements/entitlements.ts">IntegrationConfig</a></code>
- <code><a href="./src/resources/entitlements/entitlements.ts">IntegrationConfigResponse</a></code>

Methods:

- <code title="get /entitlements">client.entitlements.<a href="./src/resources/entitlements/entitlements.ts">list</a>({ ...params }) -> EntitlementsDefaultPageNumberPagination</code>
- <code title="post /entitlements">client.entitlements.<a href="./src/resources/entitlements/entitlements.ts">create</a>({ ...params }) -> Entitlement</code>
- <code title="get /entitlements/{id}">client.entitlements.<a href="./src/resources/entitlements/entitlements.ts">retrieve</a>(id, { ...params }) -> Entitlement</code>
- <code title="delete /entitlements/{id}">client.entitlements.<a href="./src/resources/entitlements/entitlements.ts">delete</a>(id) -> void</code>
- <code title="patch /entitlements/{id}">client.entitlements.<a href="./src/resources/entitlements/entitlements.ts">update</a>(id, { ...params }) -> Entitlement</code>

## Translations

Types:

- <code><a href="./src/resources/entitlements/translations.ts">EntitlementTranslation</a></code>
- <code><a href="./src/resources/entitlements/translations.ts">EntitlementTranslationsListResponse</a></code>

Methods:

- <code title="get /entitlements/{id}/translations">client.entitlements.translations.<a href="./src/resources/entitlements/translations.ts">list</a>(id, { ...params }) -> EntitlementTranslationsListResponse</code>
- <code title="put /entitlements/{id}/translations/{locale}">client.entitlements.translations.<a href="./src/resources/entitlements/translations.ts">update</a>(locale, { ...params }) -> EntitlementTranslation</code>
- <code title="delete /entitlements/{id}/translations/{locale}">client.entitlements.translations.<a href="./src/resources/entitlements/translations.ts">delete</a>(locale, { ...params }) -> void</code>

## Files

Types:

- <code><a href="./src/resources/entitlements/files.ts">FileUploadResponse</a></code>

Methods:

- <code title="post /entitlements/{id}/files">client.entitlements.files.<a href="./src/resources/entitlements/files.ts">upload</a>(id) -> FileUploadResponse</code>
- <code title="delete /entitlements/{id}/files/{file_id}">client.entitlements.files.<a href="./src/resources/entitlements/files.ts">delete</a>(fileID, { ...params }) -> void</code>

## Grants

Types:

- <code><a href="./src/resources/entitlements/grants.ts">EntitlementGrant</a></code>
- <code><a href="./src/resources/entitlements/grants.ts">LicenseKeyGrant</a></code>

Methods:

- <code title="get /entitlements/{id}/grants">client.entitlements.grants.<a href="./src/resources/entitlements/grants.ts">list</a>(id, { ...params }) -> EntitlementGrantsDefaultPageNumberPagination</code>
- <code title="post /entitlements/{id}/grants">client.entitlements.grants.<a href="./src/resources/entitlements/grants.ts">create</a>(id, { ...params }) -> EntitlementGrant</code>
- <code title="patch /entitlements/{id}/grants/{grant_id}">client.entitlements.grants.<a href="./src/resources/entitlements/grants.ts">update</a>(grantID, { ...params }) -> EntitlementGrant</code>
- <code title="delete /entitlements/{id}/grants/{grant_id}">client.entitlements.grants.<a href="./src/resources/entitlements/grants.ts">revoke</a>(grantID, { ...params }) -> EntitlementGrant</code>
- <code title="get /entitlements/grants">client.entitlements.grants.<a href="./src/resources/entitlements/grants.ts">listAll</a>({ ...params }) -> EntitlementGrantsDefaultPageNumberPagination</code>
- <code title="post /grants/{grant_id}/license-key">client.entitlements.grants.<a href="./src/resources/entitlements/grants.ts">fulfillLicenseKey</a>(grantID, { ...params }) -> EntitlementGrant</code>

# ProductCollections

Types:

- <code><a href="./src/resources/product-collections/product-collections.ts">ProductCollection</a></code>
- <code><a href="./src/resources/product-collections/product-collections.ts">ProductCollectionListResponse</a></code>
- <code><a href="./src/resources/product-collections/product-collections.ts">ProductCollectionUnarchiveResponse</a></code>
- <code><a href="./src/resources/product-collections/product-collections.ts">ProductCollectionUpdateImagesResponse</a></code>

Methods:

- <code title="get /product-collections">client.productCollections.<a href="./src/resources/product-collections/product-collections.ts">list</a>({ ...params }) -> ProductCollectionListResponsesDefaultPageNumberPagination</code>
- <code title="post /product-collections">client.productCollections.<a href="./src/resources/product-collections/product-collections.ts">create</a>({ ...params }) -> ProductCollection</code>
- <code title="get /product-collections/{id}">client.productCollections.<a href="./src/resources/product-collections/product-collections.ts">retrieve</a>(id, { ...params }) -> ProductCollection</code>
- <code title="delete /product-collections/{id}">client.productCollections.<a href="./src/resources/product-collections/product-collections.ts">delete</a>(id) -> void</code>
- <code title="patch /product-collections/{id}">client.productCollections.<a href="./src/resources/product-collections/product-collections.ts">update</a>(id, { ...params }) -> void</code>
- <code title="put /product-collections/{id}/images">client.productCollections.<a href="./src/resources/product-collections/product-collections.ts">updateImages</a>(id, { ...params }) -> ProductCollectionUpdateImagesResponse</code>
- <code title="post /product-collections/{id}/unarchive">client.productCollections.<a href="./src/resources/product-collections/product-collections.ts">unarchive</a>(id) -> ProductCollectionUnarchiveResponse</code>

## Translations

Methods:

- <code title="get /product-collections/{id}/translations">client.productCollections.translations.<a href="./src/resources/product-collections/translations.ts">list</a>(id, { ...params }) -> TranslationsListResponse</code>
- <code title="put /product-collections/{id}/translations/{locale}">client.productCollections.translations.<a href="./src/resources/product-collections/translations.ts">update</a>(locale, { ...params }) -> Translation</code>
- <code title="delete /product-collections/{id}/translations/{locale}">client.productCollections.translations.<a href="./src/resources/product-collections/translations.ts">delete</a>(locale, { ...params }) -> void</code>

## Groups

Types:

- <code><a href="./src/resources/product-collections/groups/groups.ts">GroupProduct</a></code>
- <code><a href="./src/resources/product-collections/groups/groups.ts">ProductCollectionGroupDetails</a></code>
- <code><a href="./src/resources/product-collections/groups/groups.ts">ProductCollectionGroupResponse</a></code>

Methods:

- <code title="post /product-collections/{id}/groups">client.productCollections.groups.<a href="./src/resources/product-collections/groups/groups.ts">create</a>(id, { ...params }) -> ProductCollectionGroupResponse</code>
- <code title="delete /product-collections/{id}/groups/{group_id}">client.productCollections.groups.<a href="./src/resources/product-collections/groups/groups.ts">delete</a>(groupID, { ...params }) -> void</code>
- <code title="patch /product-collections/{id}/groups/{group_id}">client.productCollections.groups.<a href="./src/resources/product-collections/groups/groups.ts">update</a>(groupID, { ...params }) -> void</code>

### Items

Types:

- <code><a href="./src/resources/product-collections/groups/items.ts">ProductCollectionProduct</a></code>
- <code><a href="./src/resources/product-collections/groups/items.ts">ItemCreateResponse</a></code>

Methods:

- <code title="post /product-collections/{id}/groups/{group_id}/items">client.productCollections.groups.items.<a href="./src/resources/product-collections/groups/items.ts">create</a>(groupID, { ...params }) -> ItemCreateResponse</code>
- <code title="delete /product-collections/{id}/groups/{group_id}/items/{item_id}">client.productCollections.groups.items.<a href="./src/resources/product-collections/groups/items.ts">delete</a>(itemID, { ...params }) -> void</code>
- <code title="patch /product-collections/{id}/groups/{group_id}/items/{item_id}">client.productCollections.groups.items.<a href="./src/resources/product-collections/groups/items.ts">update</a>(itemID, { ...params }) -> void</code>

# Moderation

Types:

- <code><a href="./src/resources/moderation.ts">ModerationCategory</a></code>
- <code><a href="./src/resources/moderation.ts">ModerationCategoryProvenance</a></code>
- <code><a href="./src/resources/moderation.ts">ModerationCategoryScores</a></code>
- <code><a href="./src/resources/moderation.ts">ModerationDecision</a></code>
- <code><a href="./src/resources/moderation.ts">ModerationProvenance</a></code>
- <code><a href="./src/resources/moderation.ts">ModerationRetrieveUsageResponse</a></code>
- <code><a href="./src/resources/moderation.ts">ModerationScreenResponse</a></code>

Methods:

- <code title="post /moderation/screen">client.moderation.<a href="./src/resources/moderation.ts">screen</a>({ ...params }) -> ModerationScreenResponse</code>
- <code title="get /moderation/usage">client.moderation.<a href="./src/resources/moderation.ts">retrieveUsage</a>() -> ModerationRetrieveUsageResponse</code>

# AppInstallation

Types:

- <code><a href="./src/resources/app-installation.ts">AppInstallationRetrieveSettingsResponse</a></code>

Methods:

- <code title="get /app-installation/settings">client.appInstallation.<a href="./src/resources/app-installation.ts">retrieveSettings</a>() -> AppInstallationRetrieveSettingsResponse</code>

# AuditLogs

Types:

- <code><a href="./src/resources/audit-logs.ts">AuditEntry</a></code>

Methods:

- <code title="get /audit-logs">client.auditLogs.<a href="./src/resources/audit-logs.ts">list</a>({ ...params }) -> AuditEntriesItemsCursorPagination</code>
- <code title="get /audit-logs/{id}">client.auditLogs.<a href="./src/resources/audit-logs.ts">retrieve</a>(id) -> AuditEntry</code>

# SecurityHistory

Methods:

- <code title="get /security-history">client.securityHistory.<a href="./src/resources/security-history.ts">list</a>({ ...params }) -> AuditEntriesItemsCursorPagination</code>

# Me

Types:

- <code><a href="./src/resources/me.ts">CredentialKind</a></code>
- <code><a href="./src/resources/me.ts">MeCredential</a></code>
- <code><a href="./src/resources/me.ts">MeResponse</a></code>

Methods:

- <code title="get /me">client.me.<a href="./src/resources/me.ts">retrieve</a>() -> MeResponse</code>
