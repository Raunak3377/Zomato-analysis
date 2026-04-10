import { useState } from 'react';
import CrudTable from '../components/CrudTable';
import { useUserCollection } from '../hooks/useUserCollection';
import { useAuth } from '../hooks/useAuth';
import { createRecord, deleteRecord } from '../lib/firestore';

export default function BatchesPage() {
  const { rows } = useUserCollection('batches');
  const { rows: courses } = useUserCollection('courses');
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', timing: '', course_id: '', teacher_name: '' });

  return (
    <div className="stack">
      <h2>Batches</h2>
      <form
        className="card form-grid"
        onSubmit={async (e) => {
          e.preventDefault();
          await createRecord(user.uid, 'batches', form);
          setForm({ name: '', timing: '', course_id: '', teacher_name: '' });
        }}
      >
        <input placeholder="Batch name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Timing" value={form.timing} onChange={(e) => setForm({ ...form, timing: e.target.value })} required />
        <select value={form.course_id} onChange={(e) => setForm({ ...form, course_id: e.target.value })} required>
          <option value="">Select course</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>
        <input placeholder="Teacher" value={form.teacher_name} onChange={(e) => setForm({ ...form, teacher_name: e.target.value })} required />
        <button type="submit">Add</button>
      </form>
      <CrudTable
        rows={rows}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'timing', label: 'Timing' },
          { key: 'course_id', label: 'Course' },
          { key: 'teacher_name', label: 'Teacher' }
        ]}
        onDelete={(id) => deleteRecord(user.uid, 'batches', id)}
      />
    </div>
  );
}
