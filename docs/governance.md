# APM Governance and Authority Policy

## 1. Purpose

APM separates market participation, research and final resolution so that no participant, creator, AI model or Keeper can unilaterally decide an outcome outside the authorized contract process.

## 2. Roles

### Factory Owner
- Sole authority to review and approve the final market outcome under current product policy.
- Reviews AI recommendations and their supporting evidence.
- May reject a recommendation and return the case for further research.
- Submits the final resolution through the authorized on-chain Factory Owner wallet.
- Must verify the transaction receipt and resulting contract state.

### Market creator
- Creates a market through the approved Factory flow.
- May submit evidence or contextual information.
- Cannot resolve a market merely because they created it.

### Participants
- Select an outcome and stake under the deployed contract rules.
- Cannot resolve markets or exercise privileged owner/Keeper controls.
- Claim their own eligible positions after valid resolution.

### AI Assistant
- Researches and explains evidence.
- Recommends a possible outcome with sources and uncertainty.
- Cannot approve, resolve, sign, submit transactions, claim, transfer funds or change permissions.

### Keeper
If separately deployed and activated, Keeper is pause-only within its authorized scope. It cannot resume, resolve, claim or move funds. Factory Owner controls resume.

## 3. Resolution workflow

1. Market reaches its deadline/cutoff.
2. AI gathers evidence and prepares a sourced recommendation.
3. Factory Owner reviews the dossier.
4. If rejected, no outcome is applied; the case returns to AI research.
5. AI produces a new recommendation and evidence record.
6. Only after explicit owner approval does the authorized Factory Owner wallet submit resolution.
7. The application confirms the transaction and reads back the on-chain result.
8. Participants claim under the deployed contract's rules.

No automatic resolution is permitted.

## 4. Contract enforcement

A UI permission check is not a security boundary. The actual deployed Factory must enforce Factory-Owner-only resolution. A source-code correction does not alter an already deployed immutable contract. Verify the deployed bytecode and owner before making a security claim.

## 5. Change control

Any change to resolution roles, Keeper permissions, fees, refunds, ownership or contract deployment requires a documented owner decision, contract review and tests.


## 6. Evidence submissions and public transparency

The proposed Market Resolution Center will allow users to inspect the evidence dossier, AI reasoning, review statuses and investigation history. Users may submit supporting evidence before the market's published evidence-submission deadline. This is evidence contribution only: it is not voting, does not trigger AI investigation and does not grant resolution permission. The deadline and timezone must be visible before submissions open; submissions close when it is reached.

If the Factory Owner rejects an AI recommendation, the case returns for further research. A new dossier version must be created while prior evidence, recommendation and rejection reason remain in the audit history. Only the Factory Owner may make the final decision and submit the on-chain resolution.

The proposed owner checkbox reads: “I confirm that the final market outcome has been verified against the published resolution criteria and supporting evidence.” It is an additional confirmation, not a substitute for contract-level authorization. After verified final resolution, the process closes under the current product decision; no further arguments, opinions, evidence submissions or votes are accepted. No appeal or reopening mechanism is approved.

These are documented policy requirements, not evidence that the interface or workflow is implemented.
