"use client";

import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CircleHelp, CreditCard, Printer, ShieldCheck, X } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { Brand } from "@/components/brand";
import { api } from "@/lib/api";
import type { Payment } from "@/lib/types";

function paymentDateTime(value: number) {
  return new Intl.DateTimeFormat("en-PK", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Karachi" }).format(new Date(value * 1000));
}

export default function PaymentsPage() {
  const query = useQuery({ queryKey: ["payments"], queryFn: () => api<Payment[]>("me/payments") });
  const [activeReceipt, setActiveReceipt] = useState<Payment | null>(null);
  const receiptDialog = useRef<HTMLDialogElement>(null);
  function openReceipt(payment: Payment) {
    setActiveReceipt(payment);
    receiptDialog.current?.showModal();
  }
  function closeReceipt() {
    receiptDialog.current?.close();
    setActiveReceipt(null);
  }

  return <div className="dashboard-page payments-page"><div className="welcome-row"><div><p className="eyebrow">ACCOUNT ACTIVITY</p><h1>Payments &amp; receipts</h1><p>Review payment records confirmed through the applicable process.</p></div></div><div className="verification-banner"><span className="verification-icon"><ShieldCheck size={18} /></span><div><strong>Clear payment statuses</strong><span>An uploaded receipt is evidence only and does not confirm a successful payment.</span></div></div><div className="inline-info"><CircleHelp size={17} /><span>Payment initiation will appear when an approved payment provider is configured for your location. No payment can be marked complete by uploading a receipt.</span></div><section className="panel table-panel"><div className="panel-heading"><div><p className="eyebrow">PAYMENT HISTORY</p><h2>Recorded transactions</h2></div><div className="payout-heading-meta">{query.data?.some((payment) => payment.demo_record) && <span className="demo-label">LOCAL SAMPLE</span>}<span className="country-pill">{query.data?.length ?? 0} records</span></div></div>{query.isLoading ? <div className="panel-loading">Loading payment history…</div> : query.isError ? <EmptyState icon={<CreditCard size={23} />} title="Couldn’t load payment records" message="Please try again when your connection is available." action={<button className="button button-outline" onClick={() => void query.refetch()}>Try again</button>} /> : !query.data?.length ? <EmptyState icon={<CreditCard size={23} />} title="No payment records yet" message="When payments are recorded for one of your committees, their confirmed status will appear here." /> : <div className="table-scroll"><table className="payment-history-table"><thead><tr><th>DATE</th><th>REFERENCE</th><th>AMOUNT</th><th>STATUS</th><th>RECEIPT</th></tr></thead><tbody>{query.data.map((payment) => <tr key={payment.id}><td data-label="Date">{paymentDateTime(payment.created_at)}</td><td data-label="Reference">{payment.reference ?? "—"}</td><td data-label="Amount">{payment.currency} {Number(payment.amount).toLocaleString()}</td><td data-label="Status"><span className={`status-pill status-${payment.status}`}>{payment.status}</span></td><td data-label="Receipt">{payment.status === "successful" ? <button className="button button-outline receipt-open-button" type="button" onClick={() => openReceipt(payment)}>View receipt</button> : <span className="receipt-unavailable">Available after payment is confirmed</span>}</td></tr>)}</tbody></table></div>}</section><div className="inline-info"><CircleHelp size={17} /><span>Need help with a payment? <a href="/app/support">Contact support</a> and include the transaction reference if available.</span></div>
    <dialog className="receipt-dialog" ref={receiptDialog} aria-labelledby="receipt-title" onClose={() => setActiveReceipt(null)}><div className="receipt-paper"><div className="receipt-topline"><Brand /><button className="icon-button receipt-close" type="button" onClick={closeReceipt} aria-label="Close receipt"><X size={18} /></button></div><div className="receipt-heading"><div><p className="eyebrow">PAYMENT RECORD</p><h2 id="receipt-title">Payment receipt</h2></div><span className="status-pill status-successful">Paid</span></div><p className="receipt-thank-you">Thank you for using AVENTRA. Keep this receipt for your personal records.</p><div className="receipt-amount"><small>AMOUNT PAID</small><strong>{activeReceipt?.currency} {Number(activeReceipt?.amount ?? 0).toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong><span>Payment status: Successful</span></div><dl className="receipt-details"><div><dt>Customer</dt><dd>{activeReceipt?.customer_name || "AVENTRA customer"}</dd></div><div><dt>Email address</dt><dd>{activeReceipt?.customer_email || "—"}</dd></div><div><dt>Committee</dt><dd>{activeReceipt?.committee_name || "Committee details unavailable"}</dd></div><div><dt>Payment date and time</dt><dd>{activeReceipt ? `${paymentDateTime(activeReceipt.created_at)} PKT` : "—"}</dd></div><div><dt>Payment reference</dt><dd>{activeReceipt?.reference || "Not provided"}</dd></div><div><dt>Record ID</dt><dd>{activeReceipt?.id || "—"}</dd></div></dl>{activeReceipt?.demo_record && <p className="receipt-demo-note">Local demo record — this sample does not confirm a real payment or transfer.</p>}<p className="receipt-disclaimer">This AVENTRA record reflects the payment status available in your account. It is not a bank-issued statement or settlement certificate.</p><div className="receipt-actions"><button className="button button-dark" type="button" onClick={() => window.print()}><Printer size={16} /> Print / Save PDF</button><button className="button button-outline" type="button" onClick={closeReceipt}>Close</button></div></div></dialog>
  </div>;
}
