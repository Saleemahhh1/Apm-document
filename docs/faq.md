# APM-Agro — Frequently Asked Questions

## 1. What is APM-Agro?

APM-Agro is an agriculture-focused prediction-market platform. It is designed to help users forecast defined agricultural outcomes using local knowledge, attributable data and blockchain-based market records.

## 2. What is the project's slogan?

**Turning Local Insights into Global Intelligence.**

## 3. Which blockchain does the current application target?

The current documented frontend configuration targets BNB Smart Chain Testnet (chain ID 97). A testnet deployment must not be described as a mainnet launch.

## 4. How do users participate?

Users connect a supported EVM wallet, select an available market, choose an outcome and stake according to the market contract's rules. The exact token, fee and deadline depend on the deployed contract version and market configuration.

## 5. Who resolves a market?

Only the Factory Owner is authorized under the current product governance policy. A market creator cannot resolve their own market. The actual deployed Factory must be verified to ensure its bytecode enforces this rule.

## 6. Does AI decide the winner?

No. AI researches evidence and provides a recommendation. The Factory Owner reviews the evidence and makes the final decision. If the recommendation is rejected, the case returns for further AI research. AI cannot submit a resolution transaction.

## 7. When can participants claim?

After a valid on-chain resolution, participants may claim according to the exact deployed contract's rules. A frontend status message is not proof of payment; the transaction and contract state must be checked.

## 8. Are refunds guaranteed if a data provider fails?

No general provider-outage refund should be promised unless the deployed contract explicitly supports that case. The reviewed generic contract refund path is limited and is not a general cancellation/refund facility.

## 9. Which agricultural price sources are used?

FAO GIEWS / FPMA is the preferred source where it provides the relevant agricultural commodity observation. FX conversion must preserve provenance. BNB/USD pricing is a separate platform utility feed.

## 10. Is APM token market price always available?

No. APM price should remain unavailable unless there is an independently verifiable public listing or approved price source. Do not display a fabricated price.

## 11. Are futures markets live?

No. Gold, Silver, Brent and WTI are described in a separate gated Phase 4 research track. The catalog must remain unavailable/non-tradable until data rights, authenticated calendars, exact contract mapping, expiry policy, settlement finality, refund policy and operational controls are approved and verified.

## 12. Is the AI Assistant production-ready?

The product policy is documented, but production provider configuration and the complete review/rejection/re-research workflow must be verified separately. The existence of an AI service or interface does not prove live readiness.

## 13. Where can I find technical information?

See the V4 application repository and the technical Markdown documents in this repository. Historical V3 records are not proof of V4 deployment or runtime status.
