# How It Works

Agro Predict is a decentralized prediction market that allows users to forecast agricultural outcomes using blockchain and oracle systems. Here’s the step-by-step workflow:

## Step 1: Market Creation
- Admins or verified creators deploy prediction markets via `MarketFactory.sol`.
- Each market represents an agricultural event (e.g., rainfall, crop yield, commodity price).

## Step 2: User Participation
- Users connect an EVM wallet and participate in supported markets using the configured on-chain token and contract flow. The current application repository is configured for BNB Testnet; do not assume mainnet availability.
- Users select outcomes for specific markets.

## Step 3: Evidence Review and Authorized Resolution
- Real-world evidence and source data inform the market outcome.
- AI may assist with analysis, but it does not decide or settle the market.
- A permitted market resolver must submit the on-chain resolution transaction under the deployed contract's authorization rules.

## Step 4: Rewards Distribution
- Users with accurate predictions receive **APM token payouts**.
- Payouts are proportional to prediction accuracy and stake size.

## Step 5: Continuous Market Lifecycle
- New markets are created weekly or based on seasonal events.
- Data is collected continuously for analytics and improving prediction accuracy.

**Core Benefits of the Workflow**
- Transparent prediction process  
- Incentivized accuracy  
- Immutable on-chain records  
- Community-driven ecosystem


## Current product behavior and boundaries

The current application includes wallet/contract interaction, market discovery and creation flows, and backend services for authentication and agricultural commodity intelligence. Agricultural price information uses FAO GIEWS / FPMA data with FX conversion and source attribution. The BNB/USD quote path is separate. AI-generated information is advisory and cannot replace an authorized on-chain resolver.

The steps above describe the intended user journey; availability of each market type, data provider and deployment must be checked against the current V4 implementation and its activation gates. Weather, satellite and generic oracle automation must not be represented as live unless separately verified.


## Market-resolution authorization check

The separate Solidity source currently inspected authorizes either the individual market owner (the creator in the inspected factory flow) or the factory owner to resolve a market. This is broader than the product policy that market resolution should remain with the authorized APM administrator/owner. The exact V4 deployed contract and its permissions must be verified and this policy mismatch resolved before public documentation claims that only the administrator can resolve markets. AI does not have settlement authority.
