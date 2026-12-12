# Platform Architecture

Agro Predict’s technology stack combines blockchain, oracles, decentralized storage, and modern frontend technologies.

## 1. Smart Contracts
- **MarketFactory.sol:** deploys new prediction markets.  
- **PredictionMarket.sol:** handles predictions, staking, and reward distribution.  
- **APMToken.sol:** native utility token for market participation and rewards.

## 2. Frontend
- Built with **React + Next.js** for fast, responsive UI.  
- Supports wallet connections: **MetaMask** and **binance wallet**.

## 3. Oracles
- Integrates **weather oracles**.  
- Integrates **commodity price feeds**.  
- Supports **AI datasets** and **satellite data providers**.

## 4. Decentralized Storage
- Market metadata stored on **IPFS/Arweave** for immutability.

## 5. Backend Indexer
- **Event listener:** monitors blockchain events.  
- **Market resolver:** calculates market results.  
- **Query optimizer:** provides efficient access to prediction data.

**Architecture Diagram**  
*(Optional: Insert image of architecture or Mermaid diagram for web docs)*


## Current implementation status — V4 clarification

- **Application frontend:** the APM product repository currently uses React, Vite, ethers.js 6 and React Router. Next.js is used by this documentation website, not by the current APM application frontend.
- **Smart-contract integration:** the V4 application repository carries the current ABI/configuration integration for APMToken, MarketFactory, PredictionMarket, LiquidityLocker and VestingManager. Solidity sources are maintained separately. Do not assume every historical contract address or example in older documents is the currently configured V4 deployment; verify chain ID, ABI provenance and deployed bytecode before publishing deployment details.
- **Agricultural data:** the current agricultural commodity-price path is based on FAO GIEWS / FPMA observations with FX conversion and source attribution. BNB/USD is a separate quote path. CoinGecko is not the agricultural commodity source.
- **AI:** the backend contains an AI Assistant and agricultural commodity context services. AI output is advisory; it is not an on-chain resolver and cannot settle a market.
- **Futures/provider boundary:** a Barchart OnDemand adapter exists at code level, but no verified account entitlement, API key, licensed public-display rights, exact-contract mapping or trusted official exchange-calendar adapter is established. Futures markets remain unavailable; this is not an active live price-feed integration.
- **Not yet established as live integrations:** weather-oracle feeds, satellite data, IPFS/Arweave storage and community governance. These remain proposed until implementation evidence is recorded.
