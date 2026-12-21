import { useState } from 'react';
import Students from './Students.jsx';
import Registrations from './Registrations.jsx';
import Report from './Report.jsx';

export default function App() {
  const [page, setPage] = useState('students');

  return (
    <div>
      <h1>Course Registration</h1>
      <nav>
        <button onClick={() => setPage('students')}>Students</button>
        <button onClick={() => setPage('registrations')}>Registrations</button>
        <button onClick={() => setPage('report')}>Report</button>
      </nav>
      <hr />
      {page === 'students' && <Students />}
      {page === 'registrations' && <Registrations />}
      {page === 'report' && <Report />}
    </div>
  );
}
