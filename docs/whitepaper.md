# APM-Agro Prediction Market — Whitepaper

**Version:** 2.0 — V4-aligned documentation edition  
**Slogan:** Turning Local Insights into Global Intelligence

## 1. Executive Summary

Agricultural producers and market participants make decisions in conditions of uncertainty: commodity prices change, weather affects production, supply chains shift and reliable information may be difficult to interpret locally.

APM-Agro is an agriculture-focused prediction-market platform designed to connect local insight with attributable information and transparent blockchain-based participation. It aims to support forecasting and information discovery through clearly defined markets, agricultural commodity intelligence and an AI research assistant.

APM is not presented as an autonomous oracle or an AI-controlled financial system. Market outcomes are reviewed and finalized by the authorized Factory Owner. AI assists with research but cannot settle a market or move funds.

## 2. Problem

### 2.1 Agricultural uncertainty
Farmers, traders and agribusinesses face uncertainty in crop and commodity outcomes, seasonal conditions and market information.

### 2.2 Fragmented information
Useful local knowledge and official public data may be distributed across different sources, units, currencies and reporting periods.

### 2.3 Trust and accountability
Users need clear market definitions, traceable evidence and transparent rules for determining outcomes and claiming payouts.

## 3. APM approach

APM-Agro combines:
- Agriculture-focused prediction markets.
- Traceable agricultural commodity information.
- FX provenance when source observations require currency conversion.
- Wallet-based participation and on-chain market records.
- AI-assisted research, evidence comparison and explanation.
- Human review and explicit Factory Owner-controlled resolution.

The platform's slogan, “Turning Local Insights into Global Intelligence,” describes the goal of organizing local information and connecting it to broader, verifiable context.

## 4. Product scope

The core product is agriculture-focused. Potential market subjects include agricultural commodity outcomes, crop-related events and other clearly defined agricultural questions that have reliable evidence and an approved resolution methodology.

The platform must not create generic crypto-price prediction examples and present them as agricultural functionality. BNB/USD is a separate platform utility quote and is not an agricultural commodity benchmark.

A separately documented Phase 4 research track examines selected exchange-traded futures as a restricted expansion. It remains gated and must not be represented as active or generally available trading.

## 5. Data principles

### 5.1 Agricultural commodity information
FAO GIEWS / FPMA is the preferred source where it provides the relevant commodity, geography and observation. Every displayed observation should preserve source identity, commodity, market/country/region, observation date, publication/retrieval timestamp, source currency and unit.

### 5.2 Currency conversion
If conversion is required, preserve the original source value and currency together with the FX source, rate, rate timestamp and converted value. Never silently substitute a missing currency or invent an FX rate.

### 5.3 Data quality
If a value is missing, stale, future-dated, malformed, mismatched or otherwise unreliable, the system should report the limitation and restrict the affected prediction where necessary. A fabricated value is never an acceptable fallback.

### 5.4 BNB and APM token pricing
BNB/USD is a separate platform/token-price service. APM's own market price should remain unavailable unless an independently verifiable public listing or approved source exists.

## 6. How the market lifecycle works

1. **Market definition:** an approved creator creates a clearly defined market through the configured Factory.
2. **Participation:** users connect a supported wallet and choose an outcome, then stake under the contract's rules.
3. **Cutoff:** new staking closes at the immutable deadline or after a confirmed contract-enforced pause where supported.
4. **Research:** AI and human reviewers gather and assess evidence.
5. **Recommendation:** AI may present a reasoned recommendation with source attribution and uncertainty.
6. **Owner decision:** the Factory Owner reviews the evidence. If the recommendation is rejected, the case returns for further research; no result is applied.
7. **Resolution:** only the Factory Owner may approve and submit the final on-chain result under current product policy.
8. **Claims:** participants claim their own positions after valid on-chain resolution, according to the deployed contract.

## 7. Governance and role separation

### Factory Owner
The Factory Owner is the sole intended final resolver. The owner must review evidence and use the authorized wallet to submit the resolution transaction.

### Market creator
A creator may create a market and provide evidence but cannot resolve it merely because they created it.

### Participants
Participants predict/stake and claim after resolution. They do not control market outcomes or privileged settings.

### AI Assistant
AI is a research and explanation tool. It cannot resolve, sign, broadcast transactions, claim, transfer funds, change permissions or resume markets.

### Keeper
If a Keeper is separately deployed and activated, its role is pause-only within explicit authorization. It cannot resume, resolve or move funds. The Factory Owner controls resume.

**Enforcement note:** frontend visibility and backend policy are not sufficient. The actual deployed Factory bytecode must enforce owner-only resolution. A source correction does not modify an already deployed immutable contract.

## 8. Smart-contract and application architecture

The current V4 application uses a React/Vite frontend, an Express backend and MongoDB. It connects to EVM wallets and the documented BNB Testnet contract configuration.

The contract system includes the APM token, Market Factory, PredictionMarket, VestingManager and LiquidityLocker components. The exact contract version, ABI, address, owner and runtime bytecode must be verified for each network.

An ABI file is an interface description, not proof that a deployed address implements it. A source-code change, build artifact and deployed contract are separate evidence items.

## 9. AI Assistant operating model

The AI Assistant should:
- Identify the exact market question and evidence requirements.
- Gather relevant sources and preserve timestamps and methodology.
- Compare conflicting observations and explain uncertainty.
- Distinguish facts, calculations, assumptions and model interpretation.
- Submit a recommendation for Factory Owner review.
- If rejected, return the case to research and produce a new recommendation.

It must never fabricate a source or outcome, make a final owner decision, or submit a transaction. Production readiness requires a verified provider configuration, secure data handling, safety testing and a complete human-review workflow.

## 10. Tokenomics

The current documented allocation model is:

| Allocation | Share |
| --- | ---: |
| Public Sale / IDO | 20% |
| Team | 12% |
| Liquidity | 10% |
| Treasury | 23% |
| Ecosystem | 25% |
| Partnerships | 10% |
| **Total** | **100%** |

The project token model records a maximum supply of 1,000,000,000 APM, subject to verification against the authoritative deployed token contract. Actual token utility, balances, vesting and liquidity locks must be checked on-chain. This paper does not assert that governance voting or a particular vesting schedule is live unless the relevant contract proves it.

## 11. Security and user-fund principles

- Contract authorization is authoritative for privileged actions.
- Claims are user-initiated and subject to contract conditions.
- A frontend message is not proof of a successful payment.
- A provider outage or disputed reference does not automatically create a refund right.
- Existing deployed contracts must not be silently replaced or overwritten.
- Credentials and signing keys must remain server-side and under an approved custody model.
- Fail closed when source data, market identity or chain state cannot be verified.

## 12. Phase 4 futures research — not active trading

The Phase 4 documents describe a separate restricted research track covering selected Gold, Silver, Brent and WTI futures. It is not part of the currently active agriculture-market promise and is not approved for live trading.

Activation blockers include provider subscription and written data rights, authenticated official exchange calendars, exact frozen contract-month mapping, expiry-risk policy, official settlement finality/correction semantics, unavailable-reference/refund rules, evidence retention, production Keeper operations and live-chain verification.

The safe current status is a read-only, unavailable and non-tradable catalog until all gates and separate owner approvals are complete.

## 13. Roadmap direction

1. Preserve and harden the V4 agriculture-focused application.
2. Verify contracts, wallet flows, authentication, data provenance and claims.
3. Complete the AI research/rejection/re-research/owner-approval workflow.
4. Close security, operational, monitoring and production-readiness requirements.
5. Evaluate separately gated expansions only after data rights, contracts, risk policies and owner approval.

Mainnet launch, additional chains, autonomous oracles, satellite-data integrations and mobile applications are future possibilities—not claims of current availability.

## 14. Documentation and status discipline

Every capability should be labelled as designed, implemented, unit-tested, CI-verified, integration-tested, live-verified or production-ready. A successful CI run proves only the checks included in that run. It does not prove live provider access, legal rights, deployed bytecode identity, production database recovery or market readiness.

The V4 application repository is the source of truth for current application implementation. Historical V3 documents are retained only as project history.


## 13. Audited future product requirements — not live

APM's future governance design includes a public Market Resolution Center. Participants may submit supporting evidence before a published evidence deadline, but they do not vote, trigger AI investigations or resolve markets. The Factory Owner reviews the AI dossier, may reject it and request further research, and alone submits the final on-chain resolution. Rejected dossiers and subsequent investigations should remain versioned and auditable. After final resolution, the current product decision closes the process to further arguments, opinions and evidence submissions.

The product roadmap also proposes clickable commodity-price observations that open a separate Create New Prediction dashboard, real event-driven notifications, and optional device-authenticator/passkey unlock. Biometric verification must remain on the user's device; APM must not collect or store biometric templates. These are roadmap requirements only. The reviewed V4 application has not been verified to implement these features, and this whitepaper does not claim they are live.
