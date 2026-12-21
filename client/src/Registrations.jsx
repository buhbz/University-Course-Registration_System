import { useEffect, useState } from 'react';
import { api } from './api.js';

export default function Registrations() {
  const [rows, setRows] = useState([]);
  const [sections, setSections] = useState([]);
  const [searchId, setSearchId] = useState('');
  const [newStudentId, setNewStudentId] = useState('');
  const [newSectionId, setNewSectionId] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [grade, setGrade] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api('/api/sections').then(setSections);
    search();
  }, []);

  async function search(e) {
    if (e) e.preventDefault();
    setRows(await api('/api/registrations?student_id=' + searchId));
  }

  async function register(e) {
    e.preventDefault();
    try {
      const result = await api('/api/registrations', 'POST', { student_id: newStudentId, section_id: newSectionId });
      setMessage(result.message);
      setShowForm(false);
      setNewStudentId('');
      setNewSectionId('');
      search();
    } catch (err) {
      setMessage('Error: ' + err.message);
    }
  }

  function openGrade(row) {
    setEditing(row);
    setGrade(row.final_grade || '');
    setMessage('');
  }

  async function saveGrade(e) {
    e.preventDefault();
    try {
      const result = await api('/api/registrations', 'PUT', {
        student_id: editing.student_id,
        section_id: editing.section_id,
        final_grade: grade,
      });
      setMessage(result.message);
      setEditing(null);
      search();
    } catch (err) {
      setMessage('Error: ' + err.message);
    }
  }

  return (
    <div>
      <h2>Registrations</h2>
      <p>{message}</p>

      {showForm ? (
        <form onSubmit={register}>
          <h3>Register a Student</h3>
          <label>
            Student ID
            <input type="number" value={newStudentId} onChange={(e) => setNewStudentId(e.target.value)} required />
          </label>
          <label>
            Section
            <select value={newSectionId} onChange={(e) => setNewSectionId(e.target.value)} required>
              <option value="">Choose a section</option>
              {sections.map((s) => (
                <option key={s.section_id} value={s.section_id}>
                  {s.section_id} - {s.course_code} ({s.semester} {s.year})
                </option>
              ))}
            </select>
          </label>
          <button type="submit">Register</button>
          <button type="button" onClick={() => { setShowForm(false); setMessage('Cancelled.'); }}>Cancel</button>
        </form>
      ) : (
        <button onClick={() => { setShowForm(true); setMessage(''); }}>Register a Student</button>
      )}

      {editing && (
        <form onSubmit={saveGrade}>
          <h3>Grade for {editing.first_name} {editing.last_name} in {editing.course_code}</h3>
          <label>
            Final grade
            <select value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option value="">No grade yet</option>
              <option>A</option>
              <option>B</option>
              <option>C</option>
              <option>D</option>
              <option>F</option>
            </select>
          </label>
          <button type="submit">Save</button>
          <button type="button" onClick={() => { setEditing(null); setMessage('Cancelled.'); }}>Cancel</button>
        </form>
      )}

      <form onSubmit={search}>
        <h3>Search</h3>
        <label>
          Student ID
          <input type="number" value={searchId} onChange={(e) => setSearchId(e.target.value)} />
        </label>
        <button type="submit">Search</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student</th>
            <th>Section</th>
            <th>Course</th>
            <th>Term</th>
            <th>Instructor</th>
            <th>Grade</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.student_id + '-' + r.section_id}>
              <td>{r.student_id}</td>
              <td>{r.first_name} {r.last_name}</td>
              <td>{r.section_id}</td>
              <td>{r.course_code} {r.course_title}</td>
              <td>{r.semester} {r.year}</td>
              <td>{r.instructor}</td>
              <td>{r.final_grade}</td>
              <td><button onClick={() => openGrade(r)}>Edit Grade</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
