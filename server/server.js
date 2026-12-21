import express from 'express';
import mysql from 'mysql2/promise';
import 'dotenv/config';

const app = express();
app.use(express.json());
app.use(express.static('../client/dist'));

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const grades = ['A', 'B', 'C', 'D', 'F'];

// Departments and sections for the dropdown menus
app.get('/api/departments', async (req, res) => {
  const [rows] = await db.query('SELECT department_id, department_name FROM department ORDER BY department_name');
  res.json(rows);
});

app.get('/api/sections', async (req, res) => {
  const [rows] = await db.query('SELECT section_id, course_code, semester, year FROM section ORDER BY section_id');
  res.json(rows);
});

// Search students by name and/or major
app.get('/api/students', async (req, res) => {
  const name = '%' + (req.query.name || '') + '%';
  const dept = req.query.department_id || null;
  const [rows] = await db.query(
    `SELECT s.student_id, s.first_name, s.last_name, s.email, s.major_department_id, d.department_name
     FROM student s
     JOIN department d ON s.major_department_id = d.department_id
     WHERE CONCAT(s.first_name, ' ', s.last_name) LIKE ?
       AND (? IS NULL OR s.major_department_id = ?)
     ORDER BY s.last_name`,
    [name, dept, dept]
  );
  res.json(rows);
});

function checkStudent(body) {
  if (!body.first_name || !body.last_name || !body.email || !body.major_department_id) {
    return 'All fields are required.';
  }
  if (!body.email.includes('@')) {
    return 'Email is not valid.';
  }
  return null;
}

// Add a student
app.post('/api/students', async (req, res) => {
  const error = checkStudent(req.body);
  if (error) return res.status(400).json({ error });
  const { first_name, last_name, email, major_department_id } = req.body;
  const [result] = await db.query(
    'INSERT INTO student (first_name, last_name, email, major_department_id) VALUES (?, ?, ?, ?)',
    [first_name, last_name, email, major_department_id]
  );
  res.json({ message: 'Student added with ID ' + result.insertId });
});

// Update a student
app.put('/api/students/:id', async (req, res) => {
  const error = checkStudent(req.body);
  if (error) return res.status(400).json({ error });
  const { first_name, last_name, email, major_department_id } = req.body;
  const [result] = await db.query(
    'UPDATE student SET first_name = ?, last_name = ?, email = ?, major_department_id = ? WHERE student_id = ?',
    [first_name, last_name, email, major_department_id, req.params.id]
  );
  if (result.affectedRows === 0) return res.status(404).json({ error: 'Student not found.' });
  res.json({ message: 'Student updated' });
});

// Join query: a student's classes with course and instructor info
app.get('/api/registrations', async (req, res) => {
  const [rows] = await db.query(
    `SELECT r.student_id, st.first_name, st.last_name, r.section_id, c.course_code, c.course_title,
            sec.semester, sec.year, i.last_name AS instructor, r.final_grade
     FROM registration r
     JOIN student st ON r.student_id = st.student_id
     JOIN section sec ON r.section_id = sec.section_id
     JOIN course c ON sec.course_code = c.course_code
     JOIN instructor i ON sec.instructor_id = i.instructor_id
     WHERE (? = '' OR r.student_id = ?)
     ORDER BY r.student_id, sec.section_id`,
    [req.query.student_id || '', req.query.student_id || '']
  );
  res.json(rows);
});

// Register a student for a section
app.post('/api/registrations', async (req, res) => {
  const { student_id, section_id } = req.body;
  if (!student_id || !section_id) {
    return res.status(400).json({ error: 'Student ID and section are required.' });
  }
  await db.query('INSERT INTO registration (student_id, section_id) VALUES (?, ?)', [student_id, section_id]);
  res.json({ message: 'Student registered' });
});

// Update a final grade
app.put('/api/registrations', async (req, res) => {
  const { student_id, section_id, final_grade } = req.body;
  if (final_grade && !grades.includes(final_grade)) {
    return res.status(400).json({ error: 'Grade must be A, B, C, D or F.' });
  }
  const [result] = await db.query(
    'UPDATE registration SET final_grade = ? WHERE student_id = ? AND section_id = ?',
    [final_grade || null, student_id, section_id]
  );
  if (result.affectedRows === 0) return res.status(404).json({ error: 'Registration not found.' });
  res.json({ message: 'Grade updated' });
});

// Report: number of students in each section (GROUP BY + COUNT)
app.get('/api/report', async (req, res) => {
  const [rows] = await db.query(
    `SELECT sec.section_id, c.course_code, c.course_title, sec.semester, sec.year,
            COUNT(r.student_id) AS enrolled, sec.max_capacity
     FROM section sec
     JOIN course c ON sec.course_code = c.course_code
     LEFT JOIN registration r ON sec.section_id = r.section_id
     GROUP BY sec.section_id, c.course_code, c.course_title, sec.semester, sec.year, sec.max_capacity
     ORDER BY sec.year, sec.section_id`
  );
  res.json(rows);
});

// Turn database errors into readable messages
app.use((err, req, res, next) => {
  let message = 'Something went wrong: ' + err.message;
  if (err.code === 'ER_DUP_ENTRY') message = 'That record already exists (duplicate value).';
  if (err.code === 'ER_NO_REFERENCED_ROW_2') message = 'That ID does not exist in the database.';
  if (err.code === 'ER_CONSTRAINT_FAILED' || err.code === 'ER_CHECK_CONSTRAINT_VIOLATED') message = 'A value is not allowed.';
  if (err.code === 'ER_BAD_FIELD_ERROR' || err.code === 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD') message = 'A value has the wrong type.';
  res.status(400).json({ error: message });
});

app.listen(3001, () => console.log('Server running at http://localhost:3001'));
