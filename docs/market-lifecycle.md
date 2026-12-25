# APM Market Lifecycle and Participant Claims

## 1. Market creation

A market should have a clear question, defined outcomes and a valid deadline. Its chain ID, Factory, market address, creator, token, fee, deadline and creation transaction must be traceable.

## 2. Participation

Users connect a supported wallet on the required network, select an outcome and stake under the deployed contract rules. The contract must enforce deadline and pause restrictions; disabling a frontend button alone is not enough.

## 3. Cutoff and research

New staking closes at the immutable deadline or after a confirmed contract-enforced pause where supported. A queued or submitted pause is not a confirmed on-chain pause.

AI may gather evidence and recommend an outcome. Factory Owner reviews the recommendation. Rejection returns the case for further research; it does not resolve the market.

## 4. Resolution

Only Factory Owner may approve and submit the final resolution under current governance. The application must confirm transaction success and read back the final market state.

## 5. Claims

Participants claim their own positions after valid resolution, subject to the deployed contract's rules. Payout calculations, fees, rounding, already-claimed protection and refund mode are contract-defined.

## 6. Refund limitations

Do not promise refunds for provider outage, missing settlement, disputes or cancellations unless the deployed contract explicitly implements that scenario. The generic contract refund path documented in the technical audit is not a universal cancellation/refund facility.

## 7. Pausing

Where Keeper is separately deployed, it may pause only within its authorized market scope. It cannot resume, resolve or transfer funds. Factory Owner controls resume. Valid claims/refunds for already resolved markets must remain available as defined by the contract.

## 8. Immutable history

Do not silently mutate a market's question, outcomes, token, deadline, fee or settlement reference after creation. Corrections and disputes require an explicit auditable policy.


## 9. Evidence-submission window

The proposed Market Resolution Center provides a published evidence-submission deadline before final resolution. Users may submit supporting evidence before that cutoff, but cannot vote, trigger AI research or resolve the market. The deadline and timezone must be visible before submissions open. Submissions close at the deadline. AI rejection returns the case for further research with a new dossier version; previous evidence and rejection reasons remain auditable. After verified final resolution, the process closes and no new arguments, opinions or evidence submissions are accepted under the current product decision.

This workflow is not verified as implemented in the current V4 application.
