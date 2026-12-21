import { useEffect, useState } from 'react';
import { api } from './api.js';

const emptyForm = { first_name: '', last_name: '', email: '', major_department_id: '' };

export default function Students() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [searchName, setSearchName] = useState('');
  const [searchDept, setSearchDept] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api('/api/departments').then(setDepartments);
    search();
  }, []);

  async function search(e) {
    if (e) e.preventDefault();
    const url = `/api/students?name=${encodeURIComponent(searchName)}&department_id=${searchDept}`;
    setStudents(await api(url));
  }

  function openAdd() {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
    setMessage('');
  }

  function openEdit(student) {
    setForm({
      first_name: student.first_name,
      last_name: student.last_name,
      email: student.email,
      major_department_id: student.major_department_id,
    });
    setEditId(student.student_id);
    setShowForm(true);
    setMessage('');
  }

  function cancel() {
    setShowForm(false);
    setMessage('Cancelled.');
  }

  async function save(e) {
    e.preventDefault();
    try {
      const result = editId
        ? await api(`/api/students/${editId}`, 'PUT', form)
        : await api('/api/students', 'POST', form);
      setMessage(result.message);
      setShowForm(false);
      search();
    } catch (err) {
      setMessage('Error: ' + err.message);
    }
  }

  return (
    <div>
      <h2>Students</h2>
      <p>{message}</p>

      {showForm ? (
        <form onSubmit={save}>
          <h3>{editId ? 'Edit Student ' + editId : 'Add Student'}</h3>
          <label>
            First name
            <input value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} required />
          </label>
          <label>
            Last name
            <input value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} required />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </label>
          <label>
            Major
            <select value={form.major_department_id} onChange={(e) => setForm({ ...form, major_department_id: e.target.value })} required>
              <option value="">Choose a department</option>
              {departments.map((d) => (
                <option key={d.department_id} value={d.department_id}>{d.department_name}</option>
              ))}
            </select>
          </label>
          <button type="submit">Save</button>
          <button type="button" onClick={cancel}>Cancel</button>
        </form>
      ) : (
        <button onClick={openAdd}>Add Student</button>
      )}

      <form onSubmit={search}>
        <h3>Search</h3>
        <label>
          Name
          <input value={searchName} onChange={(e) => setSearchName(e.target.value)} />
        </label>
        <label>
          Major
          <select value={searchDept} onChange={(e) => setSearchDept(e.target.value)}>
            <option value="">All</option>
            {departments.map((d) => (
              <option key={d.department_id} value={d.department_id}>{d.department_name}</option>
            ))}
          </select>
        </label>
        <button type="submit">Search</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Major</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.student_id}>
              <td>{s.student_id}</td>
              <td>{s.first_name}</td>
              <td>{s.last_name}</td>
              <td>{s.email}</td>
              <td>{s.department_name}</td>
              <td><button onClick={() => openEdit(s)}>Edit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
