# APM-Agro Roadmap

This roadmap separates product direction from verified implementation. A phase is not complete merely because it appears in a plan.

## Foundation — Smart contracts and testnet

- Develop and review the APM token and market contracts.
- Establish testnet deployment and wallet interaction.
- Test market creation, participation, resolution and claims.
- Maintain source, ABI and deployed-address provenance.

## Application platform — V4

- Maintain the V4 frontend and backend as the current application repository.
- Support wallet and email account workflows.
- Preserve agricultural commodity-price provenance and FX validation.
- Keep BNB token pricing separate from agricultural reference prices.
- Improve dashboard, market discovery, accessibility and mobile experience.
- Verify deployed contract compatibility before describing a feature as live.

## AI Assistant

- Research market questions and gather source evidence.
- Produce explainable recommendations with uncertainty and provenance.
- Support Factory Owner review.
- If a recommendation is rejected, trigger further research rather than automatic resolution.
- Never allow AI to resolve markets, sign transactions or move funds.
- Verify provider configuration, safety tests and review workflow before production claims.

## Phase 4 — Restricted futures research

- Maintain the read-only catalog and fail-closed validation boundary.
- Close provider entitlement and written data rights.
- Establish authenticated official exchange calendars and exact contract mapping.
- Approve expiry-risk, settlement finality, dispute and refund policies.
- Complete evidence retention, chain verification and Keeper operational controls.
- Keep all futures markets unavailable/non-tradable until every gate and separate activation approval is complete.

## Production hardening

- Verify database backups, restore, indexes and access controls.
- Verify authentication, email delivery, cookie/session security and rate limits.
- Verify contract bytecode, owner, addresses and ABI on the intended chain.
- Establish monitoring, incident response and support runbooks.
- Complete independent security review and end-to-end testing.
- Obtain explicit approval before production deployment or on-chain changes.

## Mainnet and expansion

Mainnet, additional chains, new data providers, additional market categories and mobile applications are future decisions. They are not current capabilities unless a separate release record proves implementation, testing, deployment and approval.
