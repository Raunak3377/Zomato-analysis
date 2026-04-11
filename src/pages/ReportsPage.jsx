import { useMemo } from 'react';
import { useUserCollection } from '../hooks/useUserCollection';

export default function ReportsPage() {
  const { rows: students } = useUserCollection('students');
  const { rows: payments } = useUserCollection('payments');
  const { rows: installments } = useUserCollection('installments');

  const studentWise = useMemo(() => {
    return students.map((student) => {
      const paid = payments.filter((p) => p.student_id === student.id).reduce((sum, p) => sum + Number(p.amount || 0), 0);
      const due = installments
        .filter((i) => i.student_id === student.id && i.status !== 'paid')
        .reduce((sum, i) => sum + Number(i.amount || 0), 0);
      return { id: student.id, name: student.name, paid, due };
    });
  }, [students, payments, installments]);

  return (
    <div className="stack">
      <h2>Reports</h2>
      <div className="card">
        <table>
          <thead>
            <tr><th>Student</th><th>Total Paid</th><th>Pending</th></tr>
          </thead>
          <tbody>
            {studentWise.map((row) => (
              <tr key={row.id}><td>{row.name}</td><td>{row.paid}</td><td>{row.due}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
