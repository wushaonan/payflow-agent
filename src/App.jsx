import { AlertTriangle, ArrowRight, CheckCircle2, ClipboardList, FileText, LockKeyhole, ShieldCheck, WalletCards } from 'lucide-react';
import { useMemo, useState } from 'react';
import { parseInvoiceRequest } from './lib/invoiceParser.js';
import { createPaymentRequest, createSettlementTimeline } from './lib/paymentPlan.js';
import { defaultInput, sampleInputs } from './lib/sampleInputs.js';

const moneyFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function App() {
  const [input, setInput] = useState(defaultInput);
  const [analysis, setAnalysis] = useState(() => parseInvoiceRequest(defaultInput));
  const [paymentRequest, setPaymentRequest] = useState(null);

  const timeline = useMemo(() => (paymentRequest ? createSettlementTimeline(paymentRequest) : []), [paymentRequest]);
  const invoice = analysis.invoice;

  function analyzeRequest() {
    const parsed = parseInvoiceRequest(input);
    setAnalysis(parsed);
    setPaymentRequest(null);
  }

  function generatePaymentRequest() {
    setPaymentRequest(createPaymentRequest(invoice));
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <div className="brand-row">
            <img src="/logo.png" alt="" className="logo" />
            <div>
              <p className="eyebrow">Ethereum Mexico 2026 | AI x Blockchain</p>
              <h1>PayFlow Agent</h1>
            </div>
          </div>
          <p className="lead">
            AI-assisted stablecoin invoice operations for LATAM merchants, with wallet-controlled payment approval and readable settlement records.
          </p>
        </div>
        <div className="status-strip" aria-label="Safety boundaries">
          <span><ShieldCheck size={16} /> Testnet/mock mode</span>
          <span><LockKeyhole size={16} /> No custody</span>
          <span><WalletCards size={16} /> User signs manually</span>
        </div>
      </section>

      <section className="workspace">
        <aside className="panel input-panel" aria-label="Invoice request input">
          <div className="panel-heading">
            <FileText size={20} />
            <h2>Invoice Request</h2>
          </div>

          <div className="sample-list" aria-label="Samples">
            {sampleInputs.map((sample) => (
              <button
                className="sample-button"
                key={sample.id}
                type="button"
                onClick={() => {
                  setInput(sample.text);
                  setAnalysis(parseInvoiceRequest(sample.text));
                  setPaymentRequest(null);
                }}
              >
                {sample.label}
              </button>
            ))}
          </div>

          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Natural language invoice request"
          />
          <button className="primary-action" type="button" onClick={analyzeRequest}>
            Analyze request <ArrowRight size={18} />
          </button>
        </aside>

        <section className="panel result-panel" aria-label="Parsed invoice">
          <div className="panel-heading">
            <ClipboardList size={20} />
            <h2>Structured Invoice</h2>
          </div>
          <div className="invoice-grid">
            <Field label="Payer" value={invoice.payer} />
            <Field label="Contact" value={invoice.payerContact || 'Not provided'} />
            <Field label="Amount" value={`${moneyFormatter.format(invoice.amount || 0)} ${invoice.currency}`} />
            <Field label="Due date" value={invoice.dueDate || 'Missing'} />
            <Field label="Network" value={invoice.network} />
            <Field label="Memo" value={invoice.memo} />
          </div>
          <div className="description-block">
            <span>Description</span>
            <p>{invoice.description}</p>
          </div>

          <div className={analysis.warnings.length ? 'risk-card warning' : 'risk-card clear'}>
            {analysis.warnings.length ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
            <div>
              <strong>{analysis.warnings.length ? 'Review before payment' : 'Ready for demo payment request'}</strong>
              {analysis.warnings.length ? (
                <ul>
                  {analysis.warnings.map((warning) => <li key={warning}>{warning}</li>)}
                </ul>
              ) : (
                <p>Required invoice fields are present for the mock/testnet workflow.</p>
              )}
            </div>
          </div>

          <button
            className="secondary-action"
            type="button"
            onClick={generatePaymentRequest}
            disabled={analysis.warnings.length > 0}
          >
            Generate payment request
          </button>
        </section>

        <section className="panel payment-panel" aria-label="Payment request and settlement">
          <div className="panel-heading">
            <WalletCards size={20} />
            <h2>Settlement Evidence</h2>
          </div>
          {paymentRequest ? (
            <>
              <div className="request-card">
                <span>{paymentRequest.requestId}</span>
                <strong>{paymentRequest.amount} {paymentRequest.currency}</strong>
                <p>{paymentRequest.network} {'->'} {paymentRequest.recipientAlias}</p>
              </div>
              <div className="boundary-note">
                <ShieldCheck size={18} />
                <p>{paymentRequest.aiBoundary}</p>
              </div>
              <ol className="timeline">
                {timeline.map((item) => (
                  <li key={item.status}>
                    <span>{item.status}</span>
                    <p>{item.detail}</p>
                    <code>{item.evidence}</code>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <div className="empty-state">
              <p>Generate a payment request after invoice validation. This keeps the demo sequence explicit for judges.</p>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

function Field({ label, value }) {
  return (
    <div className="field">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default App;
