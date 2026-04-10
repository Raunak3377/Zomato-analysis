import { useState } from 'react';
import CrudTable from '../components/CrudTable';
import { useUserCollection } from '../hooks/useUserCollection';
import { useAuth } from '../hooks/useAuth';
import { createRecord, deleteRecord } from '../lib/firestore';

export default function CoursesPage() {
  const { rows } = useUserCollection('courses');
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', duration: '', total_fee: '' });

  const submit = async (e) => {
    e.preventDefault();
    await createRecord(user.uid, 'courses', {
      name: form.name,
      duration: form.duration,
      total_fee: Number(form.total_fee)
    });
    setForm({ name: '', duration: '', total_fee: '' });
  };

  return (
    <div className="stack">
      <h2>Courses</h2>
      <form className="card form-grid" onSubmit={submit}>
        <input placeholder="Course name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required />
        <input type="number" placeholder="Total fee" value={form.total_fee} onChange={(e) => setForm({ ...form, total_fee: e.target.value })} required />
        <button type="submit">Add</button>
      </form>
      <CrudTable
        rows={rows}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'duration', label: 'Duration' },
          { key: 'total_fee', label: 'Total Fee' }
        ]}
        onDelete={(id) => deleteRecord(user.uid, 'courses', id)}
      />
    </div>
  );
}
