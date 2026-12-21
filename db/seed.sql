USE course_registration;

INSERT INTO department VALUES
(1, 'Computer Science', 'Engineering 210'),
(2, 'Mathematics', 'Science 305'),
(3, 'English', 'Humanities 140'),
(4, 'Business', 'Business 220'),
(5, 'Biology', 'Science 410');

INSERT INTO instructor VALUES
(1, 'Alan', 'Park', 'apark@school.edu', 1),
(2, 'Maria', 'Lopez', 'mlopez@school.edu', 1),
(3, 'Sarah', 'Kim', 'skim@school.edu', 2),
(4, 'Robert', 'Hayes', 'rhayes@school.edu', 3),
(5, 'Laura', 'Bennett', 'lbennett@school.edu', 4),
(6, 'Kevin', 'Patel', 'kpatel@school.edu', 5);

INSERT INTO course VALUES
('CS101', 'Intro to Programming', 3, 1),
('CS201', 'Data Structures', 3, 1),
('CS431', 'Database Systems', 3, 1),
('MATH150', 'Calculus I', 4, 2),
('MATH250', 'Calculus II', 4, 2),
('ENGL101', 'College Writing', 3, 3),
('BUS100', 'Intro to Business', 3, 4),
('BIO101', 'General Biology', 4, 5);

INSERT INTO course_prerequisite VALUES
('CS201', 'CS101'),
('CS431', 'CS201'),
('MATH250', 'MATH150');

INSERT INTO section VALUES
(1, 'Spring', 2026, 'ENG-101', 'MW 9:00-10:15', 30, 'CS101', 1),
(2, 'Spring', 2026, 'SCI-201', 'TTh 10:30-11:45', 30, 'MATH150', 3),
(3, 'Spring', 2026, 'HUM-110', 'MW 1:00-2:15', 25, 'ENGL101', 4),
(4, 'Spring', 2026, 'BUS-102', 'TTh 9:00-10:15', 40, 'BUS100', 5),
(5, 'Spring', 2026, 'SCI-310', 'MWF 11:00-11:50', 30, 'BIO101', 6),
(6, 'Fall', 2026, 'ENG-101', 'MW 9:00-10:15', 30, 'CS201', 2),
(7, 'Fall', 2026, 'ENG-201', 'MW 4:00-5:15', 30, 'CS431', 1),
(8, 'Fall', 2026, 'SCI-201', 'TTh 10:30-11:45', 30, 'MATH250', 3),
(9, 'Fall', 2026, 'ENG-102', 'TTh 1:00-2:15', 30, 'CS101', 2),
(10, 'Fall', 2026, 'HUM-110', 'MW 1:00-2:15', 25, 'ENGL101', 4);

INSERT INTO student VALUES
(1001, 'Ava', 'Martinez', 'ava.martinez@school.edu', 1),
(1002, 'Liam', 'Johnson', 'liam.johnson@school.edu', 1),
(1003, 'Sophia', 'Lee', 'sophia.lee@school.edu', 1),
(1004, 'Noah', 'Brown', 'noah.brown@school.edu', 2),
(1005, 'Mia', 'Davis', 'mia.davis@school.edu', 1),
(1006, 'Ethan', 'Garcia', 'ethan.garcia@school.edu', 4),
(1007, 'Olivia', 'Wilson', 'olivia.wilson@school.edu', 3),
(1008, 'Lucas', 'Anderson', 'lucas.anderson@school.edu', 2),
(1009, 'Isabella', 'Thomas', 'isabella.thomas@school.edu', 5),
(1010, 'Mason', 'Taylor', 'mason.taylor@school.edu', 1),
(1011, 'Amelia', 'Moore', 'amelia.moore@school.edu', 4),
(1012, 'Logan', 'Jackson', 'logan.jackson@school.edu', 2),
(1013, 'Harper', 'White', 'harper.white@school.edu', 1),
(1014, 'Elijah', 'Harris', 'elijah.harris@school.edu', 3),
(1015, 'Evelyn', 'Martin', 'evelyn.martin@school.edu', 5);

INSERT INTO registration VALUES
(1001, 1, 'A'), (1002, 1, 'B'), (1003, 1, 'A'), (1005, 1, 'B'), (1010, 1, 'C'), (1013, 1, 'A'),
(1004, 2, 'A'), (1008, 2, 'B'), (1012, 2, 'B'), (1001, 2, 'B'), (1003, 2, 'A'),
(1007, 3, 'A'), (1014, 3, 'B'), (1009, 3, 'C'), (1015, 3, 'A'),
(1006, 4, 'B'), (1011, 4, 'A'), (1002, 4, 'C'),
(1009, 5, 'B'), (1015, 5, 'A'), (1005, 5, 'D'),
(1001, 6, NULL), (1002, 6, NULL), (1003, 6, NULL), (1005, 6, NULL), (1013, 6, NULL),
(1004, 8, NULL), (1008, 8, NULL), (1012, 8, NULL),
(1006, 9, NULL), (1007, 9, NULL), (1011, 9, NULL), (1014, 9, NULL),
(1002, 10, NULL), (1006, 10, NULL);
