import { useEffect, useState } from 'react';
import Layout from '../components/Layout';

export default function PayrollPage() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ employeeId: '', employeeName: '', month: '', basic: 0, allowances: 0, deductions: 0, netPay: 0, status: 'pending' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('erp-token') : null;

  useEffect(() => {
    if (!token) return;
    fetch('/api/payroll', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then(setRecords)
      .catch(() => setRecords([]));
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch('/api/payroll', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    window.location.reload();
  }

  return (
    <Layout>
      <div className="page-container">
        <h1>Payroll</h1>
        <form className="entity-form" onSubmit={handleSubmit}>
          <label>Employee ID</label>
          <input value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required />
          <label>Employee Name</label>
          <input value={form.employeeName} onChange={(e) => setForm({ ...form, employeeName: e.target.value })} required />
          <label>Month</label>
          <input type="month" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} required />
          <label>Basic</label>
          <input type="number" value={form.basic} onChange={(e) => setForm({ ...form, basic: Number(e.target.value) })} required />
          <label>Allowances</label>
          <input type="number" value={form.allowances} onChange={(e) => setForm({ ...form, allowances: Number(e.target.value) })} />
          <label>Deductions</label>
          <input type="number" value={form.deductions} onChange={(e) => setForm({ ...form, deductions: Number(e.target.value) })} />
          <label>Net Pay</label>
          <input type="number" value={form.netPay} onChange={(e) => setForm({ ...form, netPay: Number(e.target.value) })} required />
          <label>Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
          </select>
          <button type="submit">Create Salary Record</button>
        </form>
        <div className="table-card">
          <h2>Payroll Records</h2>
          <table>
            <thead>
              <tr>
                <th>Emp ID</th>
                <th>Name</th>
                <th>Month</th>
                <th>Net Pay</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record._id}>
                  <td>{record.employeeId}</td>
                  <td>{record.employeeName}</td>
                  <td>{record.month}</td>
                  <td>{record.netPay}</td>
                  <td>{record.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
