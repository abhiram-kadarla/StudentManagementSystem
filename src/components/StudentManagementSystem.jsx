import { useState } from 'react';
import './StudentManagementSystem.css';
import Navbar      from './Navbar';
import StatCard    from './StatCard';
import StudentForm    from './StudentForm';
import StudentTable   from './StudentTable';

export default function StudentManagementSystem() {
  const [students, setStudents] = useState([
    { id: 1, roll: '101', name: 'Aria Sharma', marks: 92 },
    { id: 2, roll: '102', name: 'Rohan Mehta', marks: 78 },
    { id: 3, roll: '103', name: 'Priya Nair',  marks: 55 },
  ]);

  const addStudent    = s   => setStudents(prev => [...prev, s]);
  const deleteStudent = id  => setStudents(prev => prev.filter(s => s.id !== id));

  const avg    = students.length
    ? (students.reduce((sum, s) => sum + s.marks, 0) / students.length).toFixed(1)
    : '—';
  const top    = students.length ? Math.max(...students.map(s => s.marks)) : '—';
  const passed = students.filter(s => s.marks >= 50).length;

  return (
    <div className="sms-root">
      <Navbar />
      <div className="sms-container">
        <div className="sms-heading">
          <h1>Student Management</h1>
          <p>Track enrollment, marks, and performance across your cohort.</p>
        </div>

        <div className="sms-stats">
          <StatCard label="Total Students" value={students.length} accent="#8b5cf6" />
          <StatCard label="Class Average"  value={avg}            accent="#f59e0b" />
          <StatCard label="Top Score"      value={top}            accent="#10b981" />
          <StatCard label="Passed (≥ 50)"  value={passed}         accent="#38bdf8" />
        </div>

        <StudentForm  onAdd={addStudent} />
        <StudentTable students={students} onDelete={deleteStudent} />
      </div>
    </div>
  );
}
