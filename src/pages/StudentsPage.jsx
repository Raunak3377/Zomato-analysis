import { useState } from 'react';
import CrudTable from '../components/CrudTable';
import { useUserCollection } from '../hooks/useUserCollection';
import { useAuth } from '../hooks/useAuth';
import { createRecord, deleteRecord } from '../lib/firestore';
import { createFeePlan } from '../lib/functions';

export default function StudentsPage() {
  const { rows } = useUserCollection('students');
  const { rows: courses } = useUserCollection('courses');
  const { rows: batches } = useUserCollection('batches');
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    parent_name: '',
    address: '',
    course_id: '',
    batch_id: '',
    admission_date: '',
    status: 'active',
    discount: 0,
    installment_count: 4
  });

  const submit = async (e) => {
    e.preventDefault();
    const studentRef = await createRecord(user.uid, 'students', {
      name: form.name,
      phone: form.phone,
      parent_name: form.parent_name,
      address: form.address,
      course_id: form.course_id,
      batch_id: form.batch_id,
      admission_date: form.admission_date,
      status: form.status
    });

    const course = courses.find((c) => c.id === form.course_id);
    await createFeePlan({
      student_id: studentRef.id,
      total_fee: Number(course.total_fee),
      discount: Number(form.discount),
      installment_count: Number(form.installment_count)
    });

    setForm({
      name: '',
      phone: '',
      parent_name: '',
      address: '',
      course_id: '',
      batch_id: '',
      admission_date: '',
      status: 'active',
      discount: 0,
      installment_count: 4
    });
  };

  return (
    <div className="stack">
      <h2>Students</h2>
      <form className="card form-grid" onSubmit={submit}>
        <input placeholder="Student name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        <input placeholder="Parent name" value={form.parent_name} onChange={(e) => setForm({ ...form, parent_name: e.target.value })} required />
        <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
        <select value={form.course_id} onChange={(e) => setForm({ ...form, course_id: e.target.value })} required>
          <option value="">Select course</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>
        <select value={form.batch_id} onChange={(e) => setForm({ ...form, batch_id: e.target.value })} required>
          <option value="">Select batch</option>
          {batches.map((batch) => (
            <option key={batch.id} value={batch.id}>
              {batch.name}
            </option>
          ))}
        </select>
        <input type="date" value={form.admission_date} onChange={(e) => setForm({ ...form, admission_date: e.target.value })} required />
        <input type="number" placeholder="Discount" value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })} min={0} />
        <input
          type="number"
          placeholder="Installments"
          value={form.installment_count}
          onChange={(e) => setForm({ ...form, installment_count: e.target.value })}
          min={1}
          required
        />
        <button type="submit">Create Student + Fee Plan</button>
      </form>
      <CrudTable
        rows={rows}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'phone', label: 'Phone' },
          { key: 'parent_name', label: 'Parent' },
          { key: 'status', label: 'Status' }
        ]}
        onDelete={(id) => deleteRecord(user.uid, 'students', id)}
      />
    </div>
  );
}
