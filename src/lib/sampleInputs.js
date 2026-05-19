export const sampleInputs = [
  {
    id: 'mexico-saas',
    label: 'Mexico SaaS invoice',
    text: 'Create an invoice for Taller Nova in Mexico City. They owe 1,250 USDC for April SaaS subscription and onboarding support. Due on 2026-06-05. Ask them to pay on Base testnet and include memo INV-2026-041.',
  },
  {
    id: 'freelance-design',
    label: 'Freelance design payout',
    text: 'Invoice Mercado Azul for 840 USDC for landing page design work. Payer contact is ops@mercadoazul.mx. Due next Friday. Prefer Arbitrum testnet settlement. Memo: DESIGN-MAY-26.',
  },
  {
    id: 'cross-border',
    label: 'Cross-border supplier',
    text: 'Generate a payment request for Cafe Ruta supplier settlement: 3,400 USDC, invoice CR-7781, due 2026-06-12, for green coffee shipment deposit. Payer is Ruta Imports.',
  },
];

export const defaultInput = sampleInputs[0].text;
