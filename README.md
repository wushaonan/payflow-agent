# PayFlow Agent

AI-assisted stablecoin invoice and settlement workflow for LATAM small businesses.

## Hackathon Context

- Hackathon: Ethereum Mexico 2026 - AI x Blockchain | w/ Bitso
- BUIDL page: https://dorahacks.io/buidl/43910
- Theme: Payments, AI, and Blockchain
- Track focus: AI-assisted payment operations with Ethereum/L2 settlement evidence
- Team: Solo builder
- Safety mode: Testnet/mock only; no production Bitso keys and no real funds

## Problem

Small merchants and freelancers in LATAM often need faster cross-border payment workflows, but crypto payments remain hard to operate safely. A wallet transfer alone does not provide invoice context, payment status, settlement history, risk notes, or a business-friendly reconciliation record.

## Solution

PayFlow Agent turns a natural-language payment request into:

1. A structured invoice.
2. A stablecoin payment request.
3. A user-confirmed wallet payment flow.
4. A settlement timeline with risk notes and reconciliation guidance.

The AI assists with parsing, explanation, and operational records. It never signs transactions, controls funds, or bypasses wallet confirmation.

## Demo Flow

1. Choose a sample invoice request or type your own.
2. Click `Analyze request`.
3. Review the extracted invoice fields and validation warnings.
4. Generate a payment request.
5. Confirm that payment execution is user-controlled.
6. Review the mock Ethereum/L2 settlement timeline.

## Local Run

```bash
npm install
npm run dev
```

Then open the printed local URL.

## Verification

```bash
npm test
npm run build
```

## Architecture

- `src/lib/invoiceParser.js`: deterministic invoice extraction for demo inputs.
- `src/lib/paymentPlan.js`: creates a safe payment request and mock settlement timeline.
- `src/App.jsx`: single-page demo workflow for judges.
- `docs/`: submission notes, demo script, and safety boundaries.

## Sponsor And Ecosystem Alignment

PayFlow Agent is designed for the Payments + AI + Blockchain theme. It focuses on stablecoin invoice operations and LATAM merchant use cases, while leaving production Bitso integration as a documented future step until sandbox credentials, compliance boundaries, and sponsor requirements are confirmed.

## Safety Boundaries

- No mainnet funds in the MVP.
- No custody of user assets.
- No autonomous AI transaction signing.
- No hidden payment execution.
- No production Bitso API keys.
- All payment actions require explicit user wallet approval.

## What Is Built During This Hackathon

This repository starts with a narrow, judgeable MVP: natural-language invoice parsing, structured payment request generation, and mock/testnet settlement evidence. Future work can add real wallet integration, contract deployment, and Bitso sandbox API calls after the first local demo is stable.
