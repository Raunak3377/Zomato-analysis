import CrudTable from '../components/CrudTable';
import { useUserCollection } from '../hooks/useUserCollection';

export default function FeesPage() {
  const { rows: feePlans } = useUserCollection('fee_plans');
  const { rows: installments } = useUserCollection('installments');

  return (
    <div className="stack">
      <h2>Fees</h2>
      <div className="card">
        <h3>Fee Plans</h3>
        <CrudTable
          rows={feePlans}
          columns={[
            { key: 'student_id', label: 'Student ID' },
            { key: 'total_fee', label: 'Total Fee' },
            { key: 'discount', label: 'Discount' },
            { key: 'final_fee', label: 'Final Fee' }
          ]}
        />
      </div>
      <div className="card">
        <h3>Installments</h3>
        <CrudTable
          rows={installments}
          columns={[
            { key: 'student_id', label: 'Student ID' },
            { key: 'due_date', label: 'Due Date' },
            { key: 'amount', label: 'Amount' },
            { key: 'status', label: 'Status' }
          ]}
        />
      </div>
    </div>
  );
}
