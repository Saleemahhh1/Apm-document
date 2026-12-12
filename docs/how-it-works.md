# How APM-Agro Works

APM-Agro combines agriculture-focused forecasting, blockchain market records and human-reviewed research. The steps below describe the intended product workflow; the exact available actions depend on the deployed contract and enabled services.

## Step 1 — Market creation

A market is created with a clear question, defined outcomes and a deadline through the approved Market Factory flow. The market's factory, creator, token, fee and deadline should be traceable to the on-chain creation event.

## Step 2 — Research and information

Participants can review the market question and relevant agricultural information. Source data should show where it came from, its observation date, currency, unit, geography and retrieval time. AI can help explain and compare evidence but must identify uncertainty and missing information.

## Step 3 — User participation

A user connects a supported wallet on the required network, selects an outcome and stakes according to the contract's rules. The contract—not a UI-only switch—must enforce the deadline and any pause state.

## Step 4 — Market cutoff

New staking closes when the on-chain deadline is reached or a valid contract-enforced pause is confirmed. A queued pause request is not the same as an on-chain pause.

## Step 5 — AI research and owner review

The AI Assistant may gather evidence and recommend an outcome. The Factory Owner reviews the dossier. If the recommendation is rejected, the market is not resolved; the case returns for further research and a new recommendation.

## Step 6 — Explicit on-chain resolution

Only the Factory Owner may approve and submit the final resolution under current governance. The application must verify the successful transaction receipt and read back the resolved market state. AI and Keeper services cannot resolve.

## Step 7 — Participant claims

Participants claim their own positions after resolution, subject to the deployed contract's conditions. Payout, fees, rounding and refund behavior are determined by the exact contract version.

## Important limitations

- A source-code fix does not update an already deployed immutable contract.
- Do not promise refunds for provider outages or disputes unless the deployed contract explicitly supports them.
- A CI pass is not proof of live deployment or production readiness.
- Futures research remains a separate gated track and is not currently represented as live trading.
