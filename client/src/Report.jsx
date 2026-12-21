import { useEffect, useState } from 'react';
import { api } from './api.js';

export default function Report() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api('/api/report').then(setRows);
  }, []);

  return (
    <div>
      <h2>Enrollment Report</h2>
      <table>
        <thead>
          <tr>
            <th>Section</th>
            <th>Course</th>
            <th>Term</th>
            <th>Enrolled</th>
            <th>Capacity</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.section_id}>
              <td>{r.section_id}</td>
              <td>{r.course_code} {r.course_title}</td>
              <td>{r.semester} {r.year}</td>
              <td>{r.enrolled}</td>
              <td>{r.max_capacity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
