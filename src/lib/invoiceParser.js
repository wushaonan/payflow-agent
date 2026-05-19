const currencyPattern = /\b(USDC|USDT|MXN|USD|ETH)\b/i;
const amountPattern = /(?:^|\s)([$]?\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s*(USDC|USDT|MXN|USD|ETH)\b/i;
const isoDatePattern = /\b(20\d{2}-\d{2}-\d{2})\b/;
const memoPattern = /\b(?:memo|invoice|inv|reference)[:\s-]+([A-Z0-9-]{4,})\b/i;
const emailPattern = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;

export function parseInvoiceRequest(text, now = new Date('2026-05-19T00:00:00Z')) {
  const normalized = String(text || '').trim();
  const amountMatch = normalized.match(amountPattern);
  const currencyMatch = normalized.match(currencyPattern);
  const dateMatch = normalized.match(isoDatePattern);
  const memoMatch = normalized.match(memoPattern);
  const emailMatch = normalized.match(emailPattern);

  const amount = amountMatch ? Number(amountMatch[1].replace(/[$,]/g, '')) : null;
  const currency = amountMatch?.[2]?.toUpperCase() || currencyMatch?.[1]?.toUpperCase() || 'USDC';
  const network = detectNetwork(normalized);
  const payer = detectPayer(normalized);
  const dueDate = dateMatch?.[1] || inferRelativeDueDate(normalized, now);
  const memo = memoMatch?.[1] || buildFallbackMemo(payer, dueDate);

  const invoice = {
    payer,
    payerContact: emailMatch?.[0] || '',
    amount,
    currency,
    dueDate,
    network,
    memo,
    description: detectDescription(normalized),
  };

  return {
    invoice,
    warnings: validateInvoice(invoice),
  };
}

function detectNetwork(text) {
  const lower = text.toLowerCase();
  if (lower.includes('base')) return 'Base testnet';
  if (lower.includes('arbitrum')) return 'Arbitrum testnet';
  if (lower.includes('celo')) return 'Celo testnet';
  if (lower.includes('optimism')) return 'Optimism testnet';
  return 'Ethereum Sepolia';
}

function detectPayer(text) {
  const patterns = [
    /invoice\s+(?:for|to)\s+([^.,\n]+?)(?:\s+for|\s+in|\s+they|\s+who|\.|,|$)/i,
    /payment request for\s+([^:.,\n]+)(?:[:.,\n]|$)/i,
    /payer\s+(?:is|contact is)\s+([^.,\n]+?)(?:\.|,|$)/i,
    /([A-Z][A-Za-z0-9 &]+)\s+owes\s+/,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) return cleanLabel(match[1]);
  }

  return 'Unknown payer';
}

function detectDescription(text) {
  const forMatch = text.match(/\bfor\s+([^.\n]+?)(?:\.| due| payer| memo| invoice|$)/i);
  if (forMatch?.[1]) return cleanLabel(forMatch[1]);
  return 'Stablecoin invoice settlement';
}

function inferRelativeDueDate(text, now) {
  if (!/next friday/i.test(text)) return '';

  const base = new Date(now);
  const day = base.getUTCDay();
  const friday = 5;
  const delta = ((friday - day + 7) % 7) || 7;
  const due = new Date(base);
  due.setUTCDate(base.getUTCDate() + delta);
  return due.toISOString().slice(0, 10);
}

function buildFallbackMemo(payer, dueDate) {
  const compactPayer = payer === 'Unknown payer' ? 'PAYFLOW' : payer.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 14);
  const compactDate = dueDate ? dueDate.replaceAll('-', '') : 'DRAFT';
  return `${compactPayer}-${compactDate}`;
}

function validateInvoice(invoice) {
  const warnings = [];

  if (invoice.payer === 'Unknown payer') warnings.push('Payer is missing or ambiguous.');
  if (!invoice.amount || invoice.amount <= 0) warnings.push('Amount is missing or invalid.');
  if (!invoice.dueDate) warnings.push('Due date is missing.');
  if (!['USDC', 'USDT'].includes(invoice.currency)) warnings.push('MVP is optimized for stablecoin settlement; verify non-stablecoin currency before use.');
  if (!invoice.network.toLowerCase().includes('testnet') && invoice.network !== 'Ethereum Sepolia') warnings.push('Network must be testnet or mock for the hackathon MVP.');

  return warnings;
}

function cleanLabel(value) {
  return value.replace(/\s+/g, ' ').replace(/[:;]$/, '').trim();
}
