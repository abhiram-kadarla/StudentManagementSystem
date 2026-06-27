import { useState } from 'react';
import './StudentForm.css';
import InputField from './InputField';

function StudentForm({ onAdd }) {
  const [roll,      setRoll]      = useState('');
  const [name,      setName]      = useState('');
  const [marks,     setMarks]     = useState('');
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!roll.trim())                                    e.roll  = 'Roll number is required';
    else if (!/^\d+$/.test(roll.trim()))                 e.roll  = 'Must be a positive integer';
    if (!name.trim())                                    e.name  = 'Student name is required';
    else if (name.trim().length < 2)                     e.name  = 'Name must be at least 2 characters';
    if (marks === '')                                    e.marks = 'Marks are required';
    else if (Number(marks) < 0 || Number(marks) > 100)  e.marks = 'Marks must be between 0 and 100';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    onAdd({ roll: roll.trim(), name: name.trim(), marks: Number(marks), id: Date.now() });
    setRoll(''); setName(''); setMarks(''); setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2200);
  };

  return (
    <div className="student-form">
      <div className="student-form__header">
        <h2 className="student-form__title">Add Student</h2>
        <p className="student-form__subtitle">Fill in the fields below to register a new student.</p>
      </div>

      <div className="student-form__grid">
        <InputField label="Roll Number"   id="roll"  value={roll}  onChange={e => setRoll(e.target.value)}  error={errors.roll}  placeholder="e.g. 101" />
        <InputField label="Student Name"  id="name"  value={name}  onChange={e => setName(e.target.value)}  error={errors.name}  placeholder="e.g. Jane Smith" />
        <InputField label="Marks (0–100)" id="marks" value={marks} onChange={e => setMarks(e.target.value)} error={errors.marks} placeholder="e.g. 87" type="number" min={0} max={100} />
      </div>

      <button
        className={`student-form__btn${submitted ? ' student-form__btn--success' : ''}`}
        onClick={handleSubmit}
      >
        {submitted ? '✓ Student Added!' : '+ Add Student'}
      </button>
    </div>
  );
}

export default StudentForm;