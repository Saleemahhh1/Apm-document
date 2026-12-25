# APM V4 Production Readiness

**Current posture:** Development/testnet documentation. Do not describe the platform as mainnet or fully production-ready without closing the gates below.

## 1. Application identity

- Current application source of truth: `Saleemahhh1/apm-agro-prediction-v4`.
- Contract source repository: `Saleemahhh1/Apm-hardhat-contract`.
- This documentation repository: `Saleemahhh1/Apm-document`.
- V3 reports are historical and are not V4 implementation or deployment evidence.

## 2. Product capabilities and status

The V4 application documents wallet integration, markets, authentication, agricultural commodity intelligence, BNB pricing and AI Assistant work. Each capability must be assessed separately as designed, implemented, tested, live-verified or production-ready.

## 3. Production gates

- [ ] CI passes for the exact release commit.
- [ ] Frontend build and mobile/desktop browser tests pass.
- [ ] Backend health, database connectivity, indexes, backup and restore are verified.
- [ ] Email verification, login, session persistence, logout and password reset work on deployed origins.
- [ ] Wallet, network, Factory address, ABI and deployed bytecode are verified.
- [ ] Factory Owner-only resolution is enforced by the actual deployed Factory.
- [ ] Market creation, staking, resolution and participant claims are tested with test wallets.
- [ ] AI research, rejection, re-research and owner approval workflow is verified.
- [ ] FAO GIEWS / FPMA and FX provenance/failure handling are verified.
- [ ] Secrets are stored only in backend secret managers.
- [ ] Monitoring, incident response and recovery runbooks exist.
- [ ] Provider licensing and legal permissions are confirmed for every external data use.
- [ ] Separate owner approval exists for production deployment and on-chain changes.

## 4. Phase 4 futures gate

Futures research is a separate restricted track. Keep the catalog read-only, unavailable and non-tradable until provider entitlement and written data rights, authenticated official calendars, exact frozen contract mapping, expiry-risk control, official settlement finality, correction/dispute/refund policy, evidence retention, Keeper operations and live-chain verification are complete.

## 5. Roadmap

1. Preserve and harden the V4 agriculture-focused application.
2. Complete security and live integration verification.
3. Finish AI research/rejection/re-research/owner-approval behavior.
4. Close production operations and support readiness.
5. Evaluate any additional market category only after explicit product, data-rights, contract and owner approval.

## 6. Status vocabulary

- **Designed:** policy or architecture documented.
- **Implemented:** code exists at a named commit.
- **Tested:** tests passed for a named scope.
- **CI-verified:** a named CI run passed for a specific commit.
- **Live-verified:** checked against the actual deployed service or chain.
- **Production-ready:** technical, legal, operational and owner gates are all closed.

Do not describe a feature as complete based on documentation or CI alone.


## 7. Additional product-feature gates (not yet verified)

The following remain future requirements and must not be described as live until separately implemented and verified:
- [ ] Market Resolution Center with public evidence visibility, user evidence submission before a published deadline, versioned investigation history and Factory Owner-only final resolution.
- [ ] Exact evidence deadline and timezone displayed before submissions open; no post-resolution arguments or submissions under the current policy.
- [ ] Clickable eligible commodity observations opening a separate Create New Prediction dashboard with source context prefilled and user confirmation required before market creation.
- [ ] Real event-driven notifications with provenance, deduplication, read/unread state, preferences and failure handling. The current UI says “Coming soon”.
- [ ] Optional WebAuthn/passkey or platform-authenticator unlock, device revocation, secure fallback/recovery and reauthentication for sensitive actions. Biometric templates must remain on the user's device; APM must not collect or store them.
- [ ] Mobile/browser compatibility, security review, abuse controls, accessibility and end-to-end tests for each feature.

Documentation does not close these gates. No mock alerts, fabricated evidence or simulated biometric success may be used as proof.
