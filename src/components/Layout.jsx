import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const links = [
  ['/', 'Dashboard'],
  ['/students', 'Students'],
  ['/courses', 'Courses'],
  ['/batches', 'Batches'],
  ['/fees', 'Fees'],
  ['/payments', 'Payments'],
  ['/reports', 'Reports'],
  ['/settings', 'Settings']
];

export default function Layout() {
  const { pathname } = useLocation();
  const { logout, user } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h2>Institute CRM</h2>
        {links.map(([to, label]) => (
          <Link key={to} to={to} className={pathname === to ? 'active' : ''}>
            {label}
          </Link>
        ))}
      </aside>
      <main>
        <header className="topbar">
          <span>{user?.email}</span>
          <button onClick={logout}>Logout</button>
        </header>
        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
