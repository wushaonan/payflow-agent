import { describe, expect, it } from 'vitest';
import { parseInvoiceRequest } from '../src/lib/invoiceParser.js';
import { createPaymentRequest, createSettlementTimeline } from '../src/lib/paymentPlan.js';

describe('parseInvoiceRequest', () => {
  it('extracts amount, currency, date, memo, payer, and network from a SaaS invoice', () => {
    const result = parseInvoiceRequest('Create an invoice for Taller Nova in Mexico City. They owe 1,250 USDC for April SaaS subscription. Due on 2026-06-05. Ask them to pay on Base testnet and include memo INV-2026-041.');

    expect(result.invoice).toMatchObject({
      payer: 'Taller Nova',
      amount: 1250,
      currency: 'USDC',
      dueDate: '2026-06-05',
      memo: 'INV-2026-041',
      network: 'Base testnet',
    });
    expect(result.warnings).toEqual([]);
  });

  it('infers next Friday when the input uses a relative due date', () => {
    const result = parseInvoiceRequest('Invoice Mercado Azul for 840 USDC for landing page design work. Due next Friday. Prefer Arbitrum testnet settlement.');

    expect(result.invoice.dueDate).toBe('2026-05-22');
    expect(result.invoice.network).toBe('Arbitrum testnet');
  });

  it('returns warnings for incomplete payment requests', () => {
    const result = parseInvoiceRequest('Create a payment request for consulting.');

    expect(result.warnings).toContain('Amount is missing or invalid.');
    expect(result.warnings).toContain('Due date is missing.');
  });
});

describe('payment plan', () => {
  it('creates a user-approved payment request and timeline', () => {
    const { invoice } = parseInvoiceRequest('Invoice Mercado Azul for 840 USDC for design work. Due next Friday. Prefer Arbitrum testnet settlement. Memo DESIGN-MAY-26.');
    const request = createPaymentRequest(invoice);
    const timeline = createSettlementTimeline(request);

    expect(request.walletAction).toBe('User must approve transaction in their wallet');
    expect(request.aiBoundary).toContain('cannot sign');
    expect(timeline).toHaveLength(4);
    expect(timeline[2].evidence).toMatch(/^0x[a-f0-9]+$/);
  });
});
