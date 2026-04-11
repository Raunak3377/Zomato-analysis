import { useState } from 'react';
import CrudTable from '../components/CrudTable';
import { useUserCollection } from '../hooks/useUserCollection';
import { useAuth } from '../hooks/useAuth';
import { createRecord, deleteRecord } from '../lib/firestore';

export default function PaymentsPage() {
  const { rows: payments } = useUserCollection('payments');
  const { rows: students } = useUserCollection('students');
  const { user } = useAuth();
  const [form, setForm] = useState({
    student_id: '',
    amount: '',
    payment_method: 'cash',
    notes: ''
  });

  return (
    <div className="stack">
      <h2>Payments</h2>
      <form
        className="card form-grid"
        onSubmit={async (e) => {
          e.preventDefault();
          await createRecord(user.uid, 'payments', {
            ...form,
            amount: Number(form.amount),
            payment_date: new Date().toISOString()
          });
          setForm({ student_id: '', amount: '', payment_method: 'cash', notes: '' });
        }}
      >
        <select value={form.student_id} onChange={(e) => setForm({ ...form, student_id: e.target.value })} required>
          <option value="">Select student</option>
          {students.map((s) => (
            <option value={s.id} key={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <input type="number" value={form.amount} placeholder="Amount" onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
        <select value={form.payment_method} onChange={(e) => setForm({ ...form, payment_method: e.target.value })}>
          <option value="cash">Cash</option>
          <option value="online">Online</option>
          <option value="bank">Bank</option>
        </select>
        <input value={form.notes} placeholder="Notes" onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">Record Payment</button>
      </form>
      <CrudTable
        rows={payments}
        columns={[
          { key: 'student_id', label: 'Student ID' },
          { key: 'amount', label: 'Amount' },
          { key: 'payment_method', label: 'Method' },
          { key: 'payment_date', label: 'Date' }
        ]}
        onDelete={(id) => deleteRecord(user.uid, 'payments', id)}
      />
    </div>
  );
}
