import { useEffect, useState } from 'react';
import Layout from '../components/Layout';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState([]);
  const [form, setForm] = useState({ invoiceNumber: '', orderType: 'sale', reference: '', gstRate: 18, totalAmount: 0, gstAmount: 0, netAmount: 0, status: 'unpaid' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('erp-token') : null;

  useEffect(() => {
    if (!token) return;
    fetch('/api/invoices', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setInvoices)
      .catch(() => setInvoices([]));
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch('/api/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    window.location.reload();
  }

  return (
    <Layout>
      <div className="page-container">
        <h1>GST Invoices</h1>
        <form className="entity-form" onSubmit={handleSubmit}>
          <label>Invoice Number</label>
          <input value={form.invoiceNumber} onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })} required />
          <label>Order Type</label>
          <select value={form.orderType} onChange={(e) => setForm({ ...form, orderType: e.target.value })}>
            <option value="purchase">Purchase</option>
            <option value="sale">Sale</option>
          </select>
          <label>Reference</label>
          <input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} required />
          <label>GST Rate</label>
          <input type="number" value={form.gstRate} onChange={(e) => setForm({ ...form, gstRate: Number(e.target.value) })} required />
          <label>Total Amount</label>
          <input type="number" value={form.totalAmount} onChange={(e) => setForm({ ...form, totalAmount: Number(e.target.value) })} required />
          <label>GST Amount</label>
          <input type="number" value={form.gstAmount} onChange={(e) => setForm({ ...form, gstAmount: Number(e.target.value) })} required />
          <label>Net Amount</label>
          <input type="number" value={form.netAmount} onChange={(e) => setForm({ ...form, netAmount: Number(e.target.value) })} required />
          <label>Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="unpaid">Unpaid</option>
            <option value="paid">Paid</option>
          </select>
          <button type="submit">Create Invoice</button>
        </form>
        <div className="table-card">
          <h2>Invoice List</h2>
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Type</th>
                <th>Reference</th>
                <th>GST</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice._id}>
                  <td>{invoice.invoiceNumber}</td>
                  <td>{invoice.orderType}</td>
                  <td>{invoice.reference}</td>
                  <td>{invoice.gstAmount}</td>
                  <td>{invoice.totalAmount}</td>
                  <td>{invoice.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
