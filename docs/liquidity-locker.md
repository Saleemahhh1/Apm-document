# APM Liquidity Locker

## 1. Purpose

The LiquidityLocker is intended to hold designated liquidity-provider tokens under contract-defined lock conditions. Its actual security properties depend on the deployed contract's source, bytecode, owner permissions, lock records and withdrawal rules.

## 2. What a lock record should prove

For each lock, verify on-chain:
- LP token contract address.
- Lock identifier.
- Beneficiary/owner.
- Amount deposited.
- Creation timestamp.
- Unlock timestamp.
- Current locked balance.
- Withdrawal eligibility and transaction history.

A general statement that liquidity is locked is not sufficient; publish the exact chain, locker address and verifiable lock record where disclosure is approved.

## 3. Lock duration

Do not claim a minimum 12-month lock or any other fixed duration unless the actual deployed contract record proves that duration for the relevant LP position. Recommended durations in earlier drafts were proposals, not proof of an executed lock.

## 4. Withdrawal

Withdrawal is governed by the deployed LiquidityLocker implementation. Do not assume that the owner can or cannot bypass a lock without reviewing the exact contract code and deployed bytecode. A Markdown example is not the deployed contract and must not be used as proof of implementation.

## 5. Verification and transparency

Before publishing a lock claim, verify the locker address and chain, inspect the relevant on-chain lock record, confirm token balance and unlock timestamp, and retain the creation/withdrawal transaction hashes.

A source-code edit or documentation update does not create, extend or release an on-chain liquidity lock.
