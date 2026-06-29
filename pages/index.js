import Link from 'next/link';

export default function Home() {
  return (
    <div className="container">
      <main>
        <h1>Textile ERP Management</h1>
        <p>Manage inventory, production, purchasing, sales, employees, GST billing, and analytics.</p>
        <div className="cards">
          <Link href="/auth/login" className="card">Login</Link>
          <Link href="/auth/register" className="card">Register</Link>
          <Link href="/dashboard" className="card">Dashboard</Link>
        </div>
      </main>
    </div>
  );
}
