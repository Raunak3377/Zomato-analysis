import { useMemo, useState } from 'react';

export default function CrudTable({ rows, columns, onDelete }) {
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const data = useMemo(() => {
    const start = (page - 1) * pageSize;
    return rows.slice(start, start + pageSize);
  }, [rows, page]);

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));

  if (!rows.length) return <div className="center-state">No records yet.</div>;

  return (
    <div>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
            {onDelete && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>{column.render ? column.render(row[column.key], row) : String(row[column.key] ?? '-')}</td>
              ))}
              {onDelete && (
                <td>
                  <button className="danger" onClick={() => onDelete(row.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pager">
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
        <span>
          {page} / {pageCount}
        </span>
        <button disabled={page === pageCount} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}
