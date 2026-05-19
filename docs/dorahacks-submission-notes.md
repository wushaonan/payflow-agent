# DoraHacks Submission Notes

## Project

- Name: PayFlow Agent
- DoraHacks BUIDL: https://dorahacks.io/buidl/43910
- Hackathon: Ethereum Mexico 2026 - AI x Blockchain | w/ Bitso
- Theme fit: Payments, AI, and Blockchain
- Target user: LATAM small businesses, freelancers, and operators who need readable stablecoin invoice settlement records.

## Required Artifacts

- Public GitHub repository: pending creation.
- Runnable demo: local Vite app.
- Demo video: pending.
- BUIDL page: created and submitted.
- Contract address: not applicable for v0; MVP uses mock/testnet mode.
- Bitso API credentials: not used in v0.

## Judging Strategy

- Technical quality: Keep the app runnable, modular, and documented.
- Innovation: AI assists payment operations without controlling user funds.
- Real impact: Focus on invoice reconciliation and cross-border merchant payment clarity.
- Ethereum/L2 use: Show transaction request boundaries and settlement timeline in testnet/mock mode.
- Demo: Make the judge path obvious in under three minutes.

## Scope Decisions

- Use deterministic local parsing for v0 so the demo does not depend on API keys.
- Use mock transaction hashes and explorer links until a testnet wallet flow is added.
- Do not claim production payment readiness.
- Do not claim Bitso production integration.

## Open Questions For Sponsor Or Organizer

- Which Bitso sandbox APIs are preferred for hackathon demos?
- Are stablecoin invoice flows expected to use a specific chain or L2?
- Are mock/testnet flows acceptable before live wallet integration?
- Should the final submission include a video, deployed demo, or both?
