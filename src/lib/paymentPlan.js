export function createPaymentRequest(invoice) {
  const normalizedAmount = Number(invoice.amount || 0).toFixed(2);
  const requestId = `PF-${invoice.memo || 'DRAFT'}`;
  const encodedMemo = encodeURIComponent(invoice.memo || requestId);

  return {
    requestId,
    recipientAlias: 'merchant-test-wallet.eth',
    amount: normalizedAmount,
    currency: invoice.currency || 'USDC',
    network: invoice.network || 'Ethereum Sepolia',
    walletAction: 'User must approve transaction in their wallet',
    paymentUri: `ethereum:merchant-test-wallet.eth?value=${normalizedAmount}&token=${invoice.currency || 'USDC'}&memo=${encodedMemo}`,
    aiBoundary: 'AI creates the request and risk notes only; it cannot sign or submit transactions.',
  };
}

export function createSettlementTimeline(paymentRequest) {
  const hashSeed = stableHash(`${paymentRequest.requestId}:${paymentRequest.amount}:${paymentRequest.network}`);
  const txHash = `0x${hashSeed}${hashSeed}${hashSeed}${hashSeed}`.slice(0, 66);

  return [
    {
      status: 'Drafted',
      detail: 'Invoice parsed and payment request prepared.',
      evidence: paymentRequest.requestId,
    },
    {
      status: 'Awaiting wallet approval',
      detail: paymentRequest.walletAction,
      evidence: paymentRequest.paymentUri,
    },
    {
      status: 'Mock testnet submitted',
      detail: `Settlement simulated on ${paymentRequest.network}.`,
      evidence: txHash,
    },
    {
      status: 'Ready for reconciliation',
      detail: 'Merchant can match invoice memo, amount, payer, and transaction evidence.',
      evidence: `${paymentRequest.currency} ${paymentRequest.amount}`,
    },
  ];
}

function stableHash(input) {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0).toString(16).padStart(8, '0');
}
