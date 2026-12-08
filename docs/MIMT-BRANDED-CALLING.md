# MIMT — Branded Calling (Canada)

Status checked 2026-12-08. This is an implementation/owner checklist, not legal advice.

## Product availability

- Twilio lists Non-US Basic Branded Calling for Canada as **public beta**. Non-US Basic displays the business name; it does not provide the US Enhanced logo/call-reason feature set.
- Twilio's Trust Hub Compliance API resources for ISV customer onboarding are still **private beta**. MIMT cannot assume that its main account is enabled; request access from the Twilio account manager before implementing automated customer submissions.
- This is distinct from the direct-customer Console onboarding experience. MIMT operates as a multi-tenant ISV, so the correct ISV flow and account scope must be confirmed with Twilio.

## Required prerequisites

1. Approved primary Business Profile in Twilio Trust Hub.
2. Approved Voice Integrity registration (required prerequisite for Basic Branded Calling).
3. Address SID for the customer/brand address required by the Canada regulation.
4. Customer's explicit approval and a signed Letter of Authorization (LOA).
5. Evidence that the customer has legal authority to use the proposed display name; the name must be related to the business and must not contain PII.
6. The relevant MIMT phone number(s) and the account/subaccount scope confirmed by Twilio.

## ISV API flow (only after access is granted)

1. Retrieve the current Canada Compliance Regulation and version; current Twilio docs list regulation ID RNa5150dedb5f110adba478ce9dde61d56, version 4.
2. Create a Compliance Registration for the business display name and the approved customer profile/address.
3. Upload the signed LOA as a LETTER_OF_AUTHORIZATION document.
4. Link the LOA to the registration.
5. Assign eligible phone-number resources as required by the current API state.
6. Submit the registration for review (PENDING_REVIEW) only with owner/customer authorization.
7. Poll the registration status; Twilio review and carrier partner provisioning must both complete before describing a number as branded.

Twilio's API guide describes a review period of about seven business days; this is not an activation guarantee. A carrier may take additional time.

## MIMT engineering requirements before activation

- Store registration IDs/status per tenant; never share one customer's brand registration with another tenant.
- Store LOA/document references securely; never commit LOA files, personal data, secrets or full Twilio SIDs to this public repository.
- Enforce step-up authentication and explicit owner/authorized-business-admin consent for create, upload, assign and submit operations.
- Audit every state transition and webhook; verify webhook signatures and tenant ownership.
- Do not enable branded caller ID until both Twilio approval and carrier provisioning are confirmed.
- Add idempotency, retry limits, rejection correction flow and tests before enabling the feature.

## Owner actions / current blockers

- [ ] Request Trust Hub Compliance API private-beta access for ISV onboarding from Twilio account manager.
- [ ] Confirm MIMT primary Business Profile approval, Voice Integrity approval and Address SID.
- [ ] Obtain signed LOA and legal-name authority from each participating customer.
- [ ] Confirm whether numbers live on parent account or per-customer subaccounts and how the Compliance Registration maps to them.
- [ ] Obtain legal review of the display-name use, customer authorization and call-consent process.

No Trust Hub profile, registration, LOA, phone-number assignment or live call was created in this work session.

## Official Twilio references

- https://www.twilio.com/docs/voice/branded-calling
- https://www.twilio.com/docs/voice/branded-calling/non-us-basic
- https://www.twilio.com/docs/voice/branded-calling/onboard-customers-using-api
- https://www.twilio.com/docs/trust-hub/registrations/branded-calling
- https://www.twilio.com/docs/trust-hub
