# FAQ — Frequently Asked Questions

## 1. What is Agro Predict?
A decentralized prediction market for forecasting agricultural events using blockchain and oracles.

## 2. How do I participate?
Connect a wallet (MetaMask/binance wallet), stake APM tokens, and submit your prediction on a live market.

## 3. How are rewards calculated?
Rewards are proportional to prediction accuracy and stake amount.

## 4. Which data sources are used?
The current agricultural commodity-price intelligence path uses FAO GIEWS / FPMA observations with currency conversion and source attribution. BNB/USD pricing is a separate service path. Weather-oracle feeds and satellite datasets are not confirmed as live integrations.

## 5. Is the platform secure?
Yes, contracts are designed for immutability, transparency, and security audits.

## 6. Can I suggest new markets?
Yes, community governance allows verified users to propose new markets.

## 7. How can I stay updated?
Follow official channels, check the web documentation, and subscribe to newsletters for updates.


## Current implementation clarifications

- The application repository currently documents BNB Testnet as its configured chain environment; this should not be described as a mainnet launch.
- The AI Assistant can provide agricultural context and analysis, but AI does not autonomously resolve or settle markets.
- Futures/provider features must not be presented as tradable: the Barchart adapter is code-level only and the required account rights, exact contract mappings and trusted exchange-calendar integration remain outstanding.
- IPFS/Arweave storage and community governance are not confirmed as implemented in the current application.
- Security is an ongoing engineering process. Do not state that the platform has completed an independent security audit unless a formal audit report is available.


## Market-resolution authorization check

The separate Solidity source currently inspected authorizes either the individual market owner (the creator in the inspected factory flow) or the factory owner to resolve a market. This is broader than the product policy that market resolution should remain with the authorized APM administrator/owner. The exact V4 deployed contract and its permissions must be verified and this policy mismatch resolved before public documentation claims that only the administrator can resolve markets. AI does not have settlement authority.
