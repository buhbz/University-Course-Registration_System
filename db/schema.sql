DROP DATABASE IF EXISTS course_registration;
CREATE DATABASE course_registration;
USE course_registration;

CREATE TABLE department (
  department_id INT PRIMARY KEY,
  department_name VARCHAR(80) NOT NULL UNIQUE,
  office_location VARCHAR(80) NOT NULL
);

CREATE TABLE instructor (
  instructor_id INT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  department_id INT NOT NULL,
  FOREIGN KEY (department_id) REFERENCES department(department_id)
);

CREATE TABLE course (
  course_code VARCHAR(10) PRIMARY KEY,
  course_title VARCHAR(100) NOT NULL,
  units INT NOT NULL CHECK (units BETWEEN 1 AND 6),
  department_id INT NOT NULL,
  FOREIGN KEY (department_id) REFERENCES department(department_id)
);

CREATE TABLE course_prerequisite (
  course_code VARCHAR(10),
  prerequisite_course_code VARCHAR(10),
  PRIMARY KEY (course_code, prerequisite_course_code),
  FOREIGN KEY (course_code) REFERENCES course(course_code),
  FOREIGN KEY (prerequisite_course_code) REFERENCES course(course_code)
);

CREATE TABLE section (
  section_id INT PRIMARY KEY,
  semester VARCHAR(10) NOT NULL CHECK (semester IN ('Spring', 'Summer', 'Fall', 'Winter')),
  year INT NOT NULL,
  classroom VARCHAR(30) NOT NULL,
  schedule VARCHAR(40) NOT NULL,
  max_capacity INT NOT NULL CHECK (max_capacity > 0),
  course_code VARCHAR(10) NOT NULL,
  instructor_id INT NOT NULL,
  FOREIGN KEY (course_code) REFERENCES course(course_code),
  FOREIGN KEY (instructor_id) REFERENCES instructor(instructor_id)
);

CREATE TABLE student (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  major_department_id INT NOT NULL,
  FOREIGN KEY (major_department_id) REFERENCES department(department_id)
);

CREATE TABLE registration (
  student_id INT,
  section_id INT,
  final_grade VARCHAR(2) NULL CHECK (final_grade IN ('A', 'B', 'C', 'D', 'F')),
  PRIMARY KEY (student_id, section_id),
  FOREIGN KEY (student_id) REFERENCES student(student_id),
  FOREIGN KEY (section_id) REFERENCES section(section_id)
);
