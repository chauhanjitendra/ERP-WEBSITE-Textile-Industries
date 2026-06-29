import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <h2>Textile ERP</h2>
          <p>Company Management</p>
        </div>
        <nav>
          <Link href="/dashboard" className="nav-link">Dashboard</Link>
          <Link href="/analytics" className="nav-link">Analytics</Link>
          <Link href="/inventory" className="nav-link">Inventory</Link>
          <Link href="/purchase-orders" className="nav-link">Purchase</Link>
          <Link href="/sales-orders" className="nav-link">Sales</Link>
          <Link href="/production-orders" className="nav-link">Production</Link>
          <Link href="/invoices" className="nav-link">GST Billing</Link>
          <Link href="/employees" className="nav-link">Employees</Link>
          <Link href="/suppliers" className="nav-link">Suppliers</Link>
          <Link href="/customers" className="nav-link">Customers</Link>
          <Link href="/payroll" className="nav-link">Payroll</Link>
        </nav>
      </aside>
      <main className="content-area">{children}</main>
    </div>
  );
}
