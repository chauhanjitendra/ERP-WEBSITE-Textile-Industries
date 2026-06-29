import { useEffect, useState } from 'react';
import Layout from '../components/Layout';

export default function PurchaseOrders() {
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ supplier: '', item: '', quantity: 0, unitPrice: 0, status: 'pending' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('erp-token') : null;

  useEffect(() => {
    if (!token) return;
    fetch('/api/purchase-orders', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setOrders)
      .catch(() => setOrders([]));
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch('/api/purchase-orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    window.location.reload();
  }

  return (
    <Layout>
      <div className="page-container">
        <h1>Purchase Orders</h1>
        <form className="entity-form" onSubmit={handleSubmit}>
          <label>Supplier</label>
          <input value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} required />
          <label>Item</label>
          <input value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} required />
          <label>Quantity</label>
          <input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} required />
          <label>Unit Price</label>
          <input type="number" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: Number(e.target.value) })} required />
          <label>Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="received">Received</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button type="submit">Create Purchase Order</button>
        </form>
        <div className="table-card">
          <h2>Orders</h2>
          <table>
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Item</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.supplier}</td>
                  <td>{order.item}</td>
                  <td>{order.quantity}</td>
                  <td>{order.unitPrice}</td>
                  <td>{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
