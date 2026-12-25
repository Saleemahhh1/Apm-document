# APM Security and Privacy Baseline

## 1. Least privilege

- Only Factory Owner may finalize market resolution under current policy.
- Market creators and participants do not receive privileged resolver rights.
- AI is advisory only.
- Keeper, if deployed, is pause-only and cannot resume, resolve or move funds.
- Frontend and backend permission checks do not replace on-chain authorization.

## 2. Wallet safety

Never request or store a user's seed phrase or private key. Users should verify chain, destination contract, transaction method and token allowance before signing. A frontend rollback cannot reverse a confirmed blockchain transaction.

## 3. Authentication

Use server-side password hashing, single-use expiring verification/reset tokens, HTTP-only session cookies, rate limits and exact origin controls. Session revocation and password reset must be tested against the deployed backend.

## 4. Secret handling

Private keys, seed phrases, database URIs, JWT secrets, email API keys, provider API keys and RPC credentials must never be committed or exposed through browser-visible `VITE_` variables. Rotate credentials that may have been exposed.

## 5. Data integrity

Agricultural observations must retain source identity, geography, currency, unit, observation date and retrieval timestamp. FX conversions must retain rate provenance. Missing or unreliable data must not be fabricated or silently substituted.

## 6. Provider and AI safety

Provider failures, stale data or conflicting sources must fail closed where they affect prediction eligibility or settlement. AI cannot invent official evidence or resolve markets. Data licensing must permit the intended display, storage and use.

## 7. Incident records

An incident report should capture UTC discovery time, affected service/market/chain, evidence, user impact, containment, recovery, transaction references, root cause and corrective action. Do not include credentials or unnecessary personal data.


## 8. Optional biometric authentication

Biometric unlock is optional. Where supported, use WebAuthn/passkeys or a platform authenticator so fingerprint/face verification occurs on the user's device. APM must not collect or store biometric images or templates; it should store only public-key credential material and necessary metadata. Support varies by device, browser and secure-context requirements. Email/password sign-in and account recovery remain available as fallback. Device revocation and reauthentication for sensitive actions are required design gates. Biometric unlock must not bypass backend authorization, wallet ownership or on-chain permissions.

**Status:** future requirement; no passkey/WebAuthn flow was identified in the reviewed V4 authentication files. See [Market Resolution Center and Account Security Policy](market-resolution-center-and-account-security.md).
