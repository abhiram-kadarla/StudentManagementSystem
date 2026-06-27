import { useState } from 'react';
import './StudentTable.css';
import getGrade from '../utils/getGrade';
import DeleteConfirmModal from './DeleteConfirmModal';

function SortIcon({ col, sortKey, sortAsc }) {
  const active = sortKey === col;
  return (
    <span className={`sort-icon${active ? ' sort-icon--active' : ''}`}>
      {active ? (sortAsc ? '▲' : '▼') : '⇅'}
    </span>
  );
}

function StudentTable({ students, onDelete }) {
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [sortKey,      setSortKey]      = useState('roll');
  const [sortAsc,      setSortAsc]      = useState(true);
  const [search,       setSearch]       = useState('');

  const handleSort = key => {
    if (sortKey === key) setSortAsc(a => !a);
    else { setSortKey(key); setSortAsc(true); }
  };

  const filtered = students
    .filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      String(s.roll).includes(search)
    )
    .sort((a, b) => {
      const va = sortKey === 'marks' ? Number(a[sortKey]) : String(a[sortKey]).toLowerCase();
      const vb = sortKey === 'marks' ? Number(b[sortKey]) : String(b[sortKey]).toLowerCase();
      return sortAsc ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
    });

  return (
    <>
      {deleteTarget && (
        <DeleteConfirmModal
          student={deleteTarget}
          onConfirm={() => { onDelete(deleteTarget.id); setDeleteTarget(null); }}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      <div className="table-card">
        <div className="table-card__toolbar">
          <div>
            <div className="table-card__heading">Student Records</div>
            <div className="table-card__count">
              {students.length} student{students.length !== 1 ? 's' : ''} enrolled
            </div>
          </div>
          <input
            className="table-card__search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍  Search by name or roll…"
          />
        </div>

        {students.length === 0 ? (
          <div className="table-card__empty">
            <span className="table-card__empty-icon">🎓</span>
            No students yet.<br />Add your first student above.
          </div>
        ) : filtered.length === 0 ? (
          <div className="table-card__empty">
            No results for "<strong>{search}</strong>"
          </div>
        ) : (
          <div className="table-scroll">
            <table className="records-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('roll')}>
                    Roll No <SortIcon col="roll" sortKey={sortKey} sortAsc={sortAsc} />
                  </th>
                  <th onClick={() => handleSort('name')}>
                    Name <SortIcon col="name" sortKey={sortKey} sortAsc={sortAsc} />
                  </th>
                  <th className="center" onClick={() => handleSort('marks')}>
                    Marks <SortIcon col="marks" sortKey={sortKey} sortAsc={sortAsc} />
                  </th>
                  <th className="center">Grade</th>
                  <th className="center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => {
                  const grade = getGrade(s.marks);
                  return (
                    <tr key={s.id}>
                      <td className="roll-cell">{s.roll}</td>
                      <td>
                        <div className="student-cell">
                          <div className="avatar">{s.name.charAt(0).toUpperCase()}</div>
                          <span className="student-name">{s.name}</span>
                        </div>
                      </td>
                      <td className="marks-cell">
                        {s.marks}<span className="marks-denom">/100</span>
                      </td>
                      <td className="grade-cell">
                        <span
                          className="grade-badge"
                          style={{ background: grade.bg, color: grade.color }}
                        >
                          {grade.label}
                        </span>
                      </td>
                      <td className="action-cell">
                        <button className="btn-remove" onClick={() => setDeleteTarget(s)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default StudentTable;