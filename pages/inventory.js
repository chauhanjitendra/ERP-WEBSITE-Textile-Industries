import { useEffect, useState } from 'react';

export default function InventoryPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', sku: '', quantity: 0, unitPrice: 0, category: '' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('erp-token') : null;

  useEffect(() => {
    if (!token) return;
    fetch('/api/inventory', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setItems)
      .catch(() => setItems([]));
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch('/api/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    window.location.reload();
  }

  return (
    <div className="page-container">
      <h1>Inventory</h1>
      <form className="entity-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <label>SKU</label>
        <input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} required />
        <label>Quantity</label>
        <input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} required />
        <label>Unit Price</label>
        <input type="number" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: Number(e.target.value) })} required />
        <label>Category</label>
        <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <button type="submit">Add Item</button>
      </form>
      <div className="table-card">
        <h2>Inventory Items</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.sku}</td>
                <td>{item.quantity}</td>
                <td>{item.unitPrice}</td>
                <td>{item.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
