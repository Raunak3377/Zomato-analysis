import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip, Bar } from 'recharts';
import { useUserCollection } from '../hooks/useUserCollection';

export default function DashboardPage() {
  const { rows: students } = useUserCollection('students');
  const { rows: payments } = useUserCollection('payments');
  const { rows: installments } = useUserCollection('installments');

  const totalRevenue = useMemo(() => payments.reduce((sum, p) => sum + Number(p.amount || 0), 0), [payments]);
  const pendingFees = useMemo(
    () => installments.filter((i) => i.status !== 'paid').reduce((sum, i) => sum + Number(i.amount || 0), 0),
    [installments]
  );

  const monthlyRevenue = useMemo(() => {
    const map = new Map();
    payments.forEach((p) => {
      const key = new Date(p.payment_date).toISOString().slice(0, 7);
      map.set(key, (map.get(key) || 0) + Number(p.amount || 0));
    });
    return Array.from(map.entries()).map(([month, amount]) => ({ month, amount }));
  }, [payments]);

  return (
    <div className="stack">
      <h2>Dashboard</h2>
      <div className="stats-grid">
        <article className="card"><h3>Total Students</h3><p>{students.length}</p></article>
        <article className="card"><h3>Total Revenue</h3><p>{totalRevenue}</p></article>
        <article className="card"><h3>Pending Fees</h3><p>{pendingFees}</p></article>
      </div>
      <div className="card chart-card">
        <h3>Monthly Revenue</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyRevenue}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
