# APM-Agro V4 Platform Architecture

**Status:** Product and application architecture overview. It distinguishes current application components from gated or planned integrations.

## 1. Product layers

### Frontend
- React and Vite application.
- Wallet connection and BNB Testnet network checks.
- Market discovery, creation, participation, resolution controls and claims.
- Account and dashboard experiences.
- Agricultural commodity intelligence and AI Assistant interfaces where enabled.

### Backend
- Node.js and Express API.
- MongoDB-backed account/session records.
- Email verification and password recovery through a configured email provider.
- Agricultural data and FX provenance services.
- Separate BNB/USD quote service.
- AI research services subject to provider configuration and policy controls.

### Smart contracts
- APM token and associated token-management contracts.
- Market Factory and individual PredictionMarket contracts.
- Vesting and liquidity-locking contracts.
- The exact deployed version, address, owner and ABI must be verified per chain. Contract names alone do not prove deployment state.

## 2. Data boundaries

- **Agricultural price intelligence:** FAO GIEWS / FPMA observations with source currency, geography, observation date, retrieval time and FX provenance.
- **BNB quote:** separate platform/token-price utility feed; never substitute it for agricultural data.
- **AI research:** evidence synthesis and recommendations only. AI output is not an oracle transaction or market resolution.
- **Phase 4 futures research:** a separately gated expansion track. It is not a live market-data feed and must remain unavailable/non-tradable until all provider, exchange, legal, contract and operational gates are closed.

## 3. Market authority

The Factory Owner is the only intended final resolver under current product governance. Market creators and participants cannot resolve. AI cannot approve or execute a result. The deployed Factory must enforce the policy; frontend visibility is not a security boundary.

## 4. Trust and security boundaries

- Frontend variables prefixed with `VITE_` are public.
- Private API keys, database credentials and session secrets remain backend-only.
- Backend validation is not a substitute for on-chain authorization.
- A successful CI build does not prove live service health, provider entitlement or deployed bytecode identity.
- Existing deployed contracts are not changed by editing source code or ABI files.

## 5. Out of scope unless separately approved

No assumption is made that APM currently has weather-oracle automation, satellite-data ingestion, IPFS/Arweave persistence, autonomous market resolution, community on-chain governance or an active Keeper signer. These require separate implementation evidence and approval.
