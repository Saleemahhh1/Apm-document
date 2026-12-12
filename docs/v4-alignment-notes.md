# V4 Documentation Alignment Notes

**Updated:** 2026-12-12

## 1. Source-of-truth hierarchy

1. `apm-agro-prediction-v4` is the current application source repository.
2. `Apm-hardhat-contract` is the Solidity source repository.
3. `Apm-document` is the public product and technical documentation repository.
4. V3 branches, reports and commits are historical provenance. They must not be presented as V4 implementation, deployment or CI evidence without a specific migration/verification record.

## 2. Governance alignment

The current owner-approved market authority model is:
- AI researches and recommends with supporting evidence.
- Factory Owner reviews.
- Rejection returns the case for further AI research.
- Only the Factory Owner may approve and submit final resolution.
- Market creators and participants cannot resolve.
- Participants claim after valid on-chain resolution under contract rules.
- Keeper, if separately deployed, is pause-only; Factory Owner controls resume.

## 3. Contract correction history

The V1 Factory source-level owner-only resolution correction was merged to Solidity main. The V4 Resolve Panel was also updated to check the Factory Owner address. These changes do not modify any previously deployed immutable Factory. The actual deployed bytecode and owner still require verification.

## 4. Tokenomics alignment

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

Older documents that showed Treasury 13% and Ecosystem 35% have been superseded. Detailed vesting schedules from earlier drafts were contradictory and have been removed pending verification against deployed VestingManager and LiquidityLocker records.

## 5. Agriculture-first product scope

The core product remains agriculture-focused. FAO GIEWS / FPMA observations and FX provenance are used for agricultural price intelligence. BNB/USD is a separate token utility feed. Phase 4 Gold, Silver, Brent and WTI work remains a gated research track and is not live trading.

## 6. What this documentation update changed

This alignment pass updated Markdown documents only. It did not modify:
- JavaScript, TypeScript, JSX or TSX files.
- Solidity source, ABI JSON, build artifacts or deployment scripts.
- package manifests or lockfiles.
- Next.js page wrappers, Sidebar/navigation code or styles.
- Vercel/Render settings, environment variables or secrets.
- Deployed contracts, databases or production services.

## 7. Documentation-site limitation

New Markdown documents have been added under `docs/`. The existing documentation website may require page wrappers and sidebar entries to make every new page navigable. Those are application-code changes and were intentionally not made during this Markdown-only authorization. The Markdown content is committed and can be wired into the site in a separate, explicitly approved code change.
