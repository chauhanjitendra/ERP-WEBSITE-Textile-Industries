import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';

export default function Dashboard() {
  const [inventory, setInventory] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [salesOrders, setSalesOrders] = useState([]);
  const [token, setToken] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('erp-token');
    if (!saved) return;
    setToken(saved);

    const requests = [
      fetch('/api/inventory', { headers: { Authorization: `Bearer ${saved}` } }),
      fetch('/api/employees', { headers: { Authorization: `Bearer ${saved}` } }),
      fetch('/api/purchase-orders', { headers: { Authorization: `Bearer ${saved}` } }),
      fetch('/api/sales-orders', { headers: { Authorization: `Bearer ${saved}` } }),
    ];

    Promise.all(requests)
      .then((responses) => Promise.all(responses.map((res) => res.json())))
      .then(([inventoryData, employeeData, purchaseData, salesData]) => {
        setInventory(inventoryData);
        setEmployees(employeeData);
        setPurchaseOrders(purchaseData);
        setSalesOrders(salesData);
      })
      .catch(() => {
        setInventory([]);
        setEmployees([]);
        setPurchaseOrders([]);
        setSalesOrders([]);
      });
  }, []);

  return (
    <Layout>
      <div className="page-container">
        <header className="dashboard-header">
          <div>
            <h1>ERP Dashboard</h1>
            <p>Overview of inventory, production, purchase, sales, and employee activity.</p>
          </div>
          <div className="dashboard-actions">
            <Link href="/inventory" className="button">Inventory</Link>
            <Link href="/purchase-orders" className="button">Purchase</Link>
            <Link href="/sales-orders" className="button">Sales</Link>
          </div>
        </header>

        <section className="stats-grid">
          <div className="card">Inventory items: {inventory.length}</div>
          <div className="card">Employees: {employees.length}</div>
          <div className="card">Purchase orders: {purchaseOrders.length}</div>
          <div className="card">Sales orders: {salesOrders.length}</div>
        </section>

        <section className="panel-grid">
          <div className="panel">
            <h2>Stock Summary</h2>
            <ul>
              {inventory.slice(0, 5).map((item) => (
                <li key={item._id}>{item.name} ({item.quantity})</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h2>Recent Orders</h2>
            <ul>
              {purchaseOrders.slice(0, 3).map((order) => (
                <li key={order._id}>{order.item} - {order.status}</li>
              ))}
              {salesOrders.slice(0, 3).map((order) => (
                <li key={order._id}>{order.item} - {order.status}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
}
