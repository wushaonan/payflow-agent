# Safety Boundaries

PayFlow Agent is intentionally designed as an assisted payment workflow, not an autonomous financial agent.

## AI Boundaries

- AI may parse invoice text into structured fields.
- AI may explain risks, missing fields, and operational next steps.
- AI may draft reconciliation notes.
- AI must not sign transactions.
- AI must not choose to move funds without user approval.
- AI must not hide transaction details from the user.

## Wallet And Funds Boundaries

- The MVP does not custody assets.
- The MVP does not store private keys.
- The MVP does not execute mainnet transactions.
- Payment requests are presented for user review.
- Real execution must happen through an explicit wallet confirmation step.

## Bitso Boundaries

- No production Bitso API keys are used.
- No real Bitso customer data is used.
- Sandbox integration is future work until sponsor requirements are confirmed.

## Demo Boundaries

- Mock transaction hashes are labeled as mock/testnet evidence.
- Settlement status is simulated for a deterministic judge path.
- The README and UI distinguish completed behavior from future integrations.
