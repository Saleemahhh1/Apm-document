# APM Token Vesting and Liquidity Locks

## 1. Purpose

Vesting and liquidity locks are intended to support transparent allocation, long-term alignment and responsible token distribution. The actual enforceable schedule is the schedule stored in the deployed VestingManager or LiquidityLocker contract.

## 2. Current allocation model

| Allocation | Percentage |
| --- | ---: |
| Public Sale / IDO | 20% |
| Team | 12% |
| Liquidity | 10% |
| Treasury | 23% |
| Ecosystem | 25% |
| Partnerships | 10% |
| **Total** | **100%** |

These percentages describe the current project allocation model. They do not independently establish a vesting start time, cliff, unlock percentage or release interval.

## 3. Schedule verification

Older drafts of this document contained conflicting schedules for team, treasury, partnerships and liquidity. Those figures are not treated as authoritative here.

Before publishing a specific cliff, TGE unlock, linear vesting period or liquidity-lock duration, verify it from:
1. The exact deployed VestingManager/LiquidityLocker address and chain.
2. The contract's stored allocation and schedule values.
3. The beneficiary/allocation records.
4. On-chain release and withdrawal events.
5. The relevant source/artifact and deployed bytecode.

## 4. Transparency requirements

A public vesting record should identify allocation category, beneficiary or wallet (where disclosure is approved), total allocation, released amount, remaining amount, start timestamp, cliff, vesting duration, next unlock and source transaction/event.

## 5. Important limitation

A Markdown schedule cannot lock tokens. Only the correctly deployed and configured contract can enforce on-chain vesting or liquidity locks. Do not describe tokens as locked or vested without checking the actual contract state.
