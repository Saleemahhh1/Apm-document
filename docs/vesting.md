# Vesting Schedule

The Agro Prediction Market (APM) tokenomics model uses a transparent, on-chain vesting mechanism to ensure fairness, sustainability, and long-term alignment among all ecosystem participants.

Below is the complete breakdown of how each allocation vests, why it exists, and how it supports ecosystem growth.

---

## 📌 Public Sale / IDO — 20%

| Detail | Schedule |
|-------|----------|
| TGE Unlock | ***100%** |
| Cliff | None |
| Vesting | **6 months linear** |

Designed to give early users fair distribution while preventing early dumping.

---

## 👥 Team — 12%

| Detail | Schedule |
|-------|----------|
| TGE Unlock | **0%** |
| Cliff | **3 months** |
| Vesting | **6 months linear** |

Ensures team commitment, long-term alignment, and investor protection.

---

## 🏦 Treasury — 13%

| Detail | Schedule |
|-------|----------|
| TGE Unlock | **10%** |
| Cliff | None |
| Vesting | ** 6 months linear** |

Used for operations, audits, grants, and future development.

---

## 🤝 Partnerships — 10%

| Detail | Schedule |
|-------|----------|
| TGE Unlock | 0% |
| Cliff | **3 months** |
| Vesting | **6 months linear** |

Ensures genuine value from partners before tokens unlock.

---

## 🌱 Ecosystem Incentives — 35%

| Detail | Schedule |
|-------|----------|
| TGE Unlock | **0%** |
| Cliff | None |
| Vesting | **36–48 months emission model** |

Used for:
- staking rewards  
- user incentives  
- validator rewards  
- contributor bonuses  
- developer / community grants  

---

## 💧 Liquidity — 10%

| Detail | Schedule |
|-------|----------|
| TGE Unlock | **100%** (LP creation) |
| LP Lock | **6 months** |
| Vesting | None |

Ensures strong market stability and trust.

---

## 🔐 Security & Transparency

All vesting is handled via:
- on-chain smart contracts  
- multi-sig controlled wallets  
- immutable release schedules  

This guarantees zero manual interference and protects long-term value.

---

## 🧩 Summary Table

| Allocation | % | TGE | Cliff | Vesting | Notes |
|-----------|----|-----|-------|---------|-------|
| Public Sale | 20% | 100% | None | 6m linear | Fair distribution |
| Team | 12% | 0% | 12m | 24m linear | Long-term alignment |
| Treasury | 13% | 10% | None | 36m linear | Operational growth |
| Partnerships | 10% | 0% | 3–6m | 12m linear | Strategic value |
| Ecosystem | 35% | 0% | None | 36–48m | Rewards & incentives |
| Liquidity | 10% | 100% | 12m LP lock | None | Stability |

---

APM’s vesting model ensures the ecosystem grows sustainably, securely, and transparently, while protecting users and investors.


## Implementation and schedule verification note

The schedules and summary table above contain internal inconsistencies (including different team/treasury/partnership cliffs and durations). They are therefore historical planning text, not a verified statement of the current deployed vesting schedule.

The separate Solidity source currently available in `Apm-hardhat-contract` defines a `VestingManager` with a cumulative team vesting cap of 25,000,000 APM (5% of that source's 500,000,000 APM maximum supply). Its `createVesting` function accepts owner-supplied start, cliff and total duration values; the source comment gives a 12-month cliff and 36-month total duration as an example, not a universal enforced schedule. The exact deployed contract/version, token supply and beneficiary schedules must be verified on the target chain before publishing any individual vesting claim.
