import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import useAuth from '../utils/useAuth';

export default function AnalyticsPage() {
  const token = useAuth();
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    if (!token) return;

    fetch('/api/analytics', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setMetrics)
      .catch(() => setMetrics(null));
  }, [token]);

  if (!token) {
    return null;
  }

  return (
    <Layout>
      <div className="page-container">
        <h1>Analytics Dashboard</h1>
        {metrics ? (
          <div className="stats-grid">
            <div className="card">
              <h3>Total Inventory</h3>
              <p>{metrics.inventoryCount}</p>
            </div>
            <div className="card">
              <h3>Total Employees</h3>
              <p>{metrics.employeeCount}</p>
            </div>
            <div className="card">
              <h3>Purchase Orders</h3>
              <p>{metrics.purchaseCount}</p>
            </div>
            <div className="card">
              <h3>Sales Orders</h3>
              <p>{metrics.salesCount}</p>
            </div>
            <div className="card">
              <h3>Production Orders</h3>
              <p>{metrics.productionCount}</p>
            </div>
            <div className="card">
              <h3>Invoice Count</h3>
              <p>{metrics.invoiceCount}</p>
            </div>
          </div>
        ) : (
          <p>Loading analytics...</p>
        )}
      </div>
    </Layout>
  );
}
