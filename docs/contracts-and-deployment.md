# APM Contracts and Deployment Verification

## 1. Contract components

The APM contract system includes:
- APM token.
- Market Factory.
- PredictionMarket instances.
- VestingManager.
- LiquidityLocker.

The exact contract version and capabilities depend on the deployed source/artifact and chain address.

## 2. Source, ABI and deployment

These are different things:
- Solidity source is the human-readable contract implementation.
- A compiled artifact binds source to compiler/build settings.
- ABI describes functions, events and arguments.
- A deployed address identifies bytecode on a specific chain.
- A frontend address or ABI does not prove that the deployed bytecode matches.

## 3. Owner-only resolution

Current product governance requires Factory-Owner-only resolution. The V1 source correction was merged to the Solidity repository main branch and the V4 frontend Resolve Panel was updated. These changes do not modify an already deployed immutable Factory.

Before claiming a deployed Factory enforces owner-only resolution, verify its chain, address, runtime bytecode, owner and resolver behavior. If the configured Factory does not enforce the rule, a separately reviewed new Factory deployment may be required.

## 4. Required deployment register

For each contract, record:
- Contract name and role.
- Solidity repository and source commit.
- Compiler version and optimizer settings.
- Artifact and ABI provenance.
- Chain name and chain ID.
- Deployed address and deployment transaction.
- Runtime bytecode hash and verification result.
- Current owner and relevant immutable configuration.
- Verification timestamp and reviewer.

## 5. Deployment safety

- Never overwrite an existing deployed address in documentation without preserving history.
- Do not infer that editing source or ABI upgrades a deployed contract.
- Do not deploy or execute live transactions without explicit owner approval.
- The project owner performs any authorized deployment personally.
- A successful compile or CI run is not live-chain verification.
