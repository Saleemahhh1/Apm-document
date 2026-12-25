# APM-Agro Documentation

This repository contains the public-facing product documentation, whitepaper and technical reference material for **APM-Agro Prediction Market**.

**Product slogan:** Turning Local Insights into Global Intelligence.

## Source-of-truth repositories

- **V4 application:** https://github.com/Saleemahhh1/apm-agro-prediction-v4
- **Solidity contracts:** https://github.com/Saleemahhh1/Apm-hardhat-contract
- **Documentation:** https://github.com/Saleemahhh1/Apm-document

The V4 application repository is the source of truth for the current application. Older V3 material is historical only and must not be described as the current V4 implementation or deployment.

## Product definition

APM-Agro is an agriculture-focused prediction-market platform. It aims to help participants use local knowledge and attributable agricultural information to forecast defined outcomes. The platform combines blockchain-based market records, agricultural commodity intelligence and an AI research assistant.

Core principles:
- Agriculture is the primary market domain.
- FAO GIEWS / FPMA is the preferred agricultural commodity-price source where applicable; FX conversions must preserve source and rate provenance.
- BNB/USD is a separate platform utility quote, not an agricultural benchmark.
- AI researches and recommends; it never resolves a market or submits a transaction.
- Only the Factory Owner may approve and finalize a market result under current governance.
- Participants claim after a valid on-chain resolution, according to the deployed contract.
- A source-code change does not update an already deployed immutable contract.

## Documentation contents

- [Whitepaper](docs/whitepaper.md)
- [One-pager](docs/one-pager.md)
- [Introduction](docs/introduction.md)
- [How it works](docs/how-it-works.md)
- [Architecture](docs/architecture.md)
- [Governance and authority](docs/governance.md)
- [AI Assistant policy](docs/ai-assistant.md)
- [Market lifecycle and user funds](docs/market-lifecycle.md)
- [Security and privacy](docs/security-and-privacy.md)
- [Contracts and deployment](docs/contracts-and-deployment.md)
- [Production readiness and roadmap](docs/production-readiness.md)
- [V4 documentation alignment notes](docs/v4-alignment-notes.md)
- [FAQ](docs/faq.md)
- [Tokenomics](docs/tokenomics.md)
- [Vesting](docs/vesting.md)
- [Roadmap](docs/roadmap.md)
- [Team](docs/team.md)

## Technology overview

The V4 application uses React/Vite, ethers.js, an Express backend and MongoDB. Wallet and contract interactions target the configured BNB Testnet environment. Email account workflows are backend-mediated. Specific integration status and production gates are described in the technical documents; this repository does not claim every planned integration is live.

## Local documentation site

This repository includes a Next.js/Tailwind documentation site. Markdown source files live in `docs/`. Existing site pages may use page wrappers and sidebar entries to render Markdown. This documentation update changes Markdown files only; it does not modify JavaScript/React page wrappers, sidebar code, package files or deployment configuration. Newly added Markdown files may therefore require a separate, explicitly authorized site-navigation/code update before they appear as navigable pages in the website.

## Contributing

- Keep product claims aligned with the V4 source-of-truth repository and verified contract behavior.
- Distinguish planned, designed, implemented, tested, live-verified and production-ready features.
- Never publish secrets, private keys, seed phrases, credentials or personal account data.
- Do not claim oracle automation, autonomous resolution, governance voting or refunds unless the current deployed implementation supports them.
- Update the relevant Markdown and the documentation index together when product policy changes.

---
Documentation is descriptive. It does not authorize contract deployment, production configuration changes or live transactions.


## Market Resolution Center and account-security roadmap

The proposed Market Resolution Center, evidence-submission deadline, public evidence history, owner confirmation, clickable commodity-price-to-prediction flow, event-driven notifications and optional biometric/passkey unlock are specified in [Market Resolution Center and Account Security Policy](docs/market-resolution-center-and-account-security.md).

**Audit status: NOT IMPLEMENTED / NOT VERIFIED.** The V4 application currently labels Notifications & Alerts as “Coming soon”; the reviewed commodity-price cards are not click-to-create prediction controls; and the reviewed routes/authentication files do not show a separate Create New Prediction dashboard or passkey/WebAuthn flow. These documents record future requirements only, not current capabilities.
