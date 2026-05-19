# PayFlow Agent Implementation Plan

## Current MVP

- Local React/Vite demo.
- Deterministic natural-language invoice parser.
- Structured invoice review.
- Stablecoin payment request generation.
- Mock/testnet settlement timeline.
- Explicit AI, wallet, Bitso, and funds safety boundaries.

## Next Engineering Tasks

1. Create a public GitHub repository named `payflow-agent`.
2. Add a real wallet-readiness layer with a visible "connect wallet" boundary.
3. Add testnet transaction creation behind an explicit user confirmation step.
4. Deploy a static demo so judges do not need to run locally.
5. Record a 1 to 3 minute demo video.
6. Update the DoraHacks BUIDL GitHub field from the profile link to the project repo.

## Wallet Integration Boundary

The first real wallet step should create and display transaction parameters only. It should not auto-submit anything. A user-controlled wallet confirmation remains mandatory.

## Bitso Integration Boundary

Bitso sandbox integration should remain optional until sponsor requirements are clear. Do not add production API keys, real account IDs, or customer data.

## Verification Gate

Before updating DoraHacks:

- `npm test`
- `npm run lint`
- `npm run build`
- Local browser check with sample invoice
- README confirms no real-fund or production API claims
