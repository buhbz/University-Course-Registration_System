# University Course Registration System

A React and Express web app for managing student records, registering students for course sections, and recording final grades built for a final project. The enrollment report shows how many seats are filled in each section.

DEMO: https://www.youtube.com/watch?v=Ew4xTLHyuIA


Prerequisites

- Node.js 20 or newer
- MariaDB or MySQL running on your computer
- A web browser (Chrome, Firefox or Safari)


### 1. Set up the database

**Warning:** `schema.sql` deletes and recreates the `course_registration` database. Back up any existing data first.

Run these from the project folder:

  sudo mariadb < db/schema.sql
  sudo mariadb < db/seed.sql

schema.sql creates the course_registration database and its tables.
seed.sql adds the sample data.

Create a user for the app (change the password):

  sudo mariadb -e "CREATE USER 'courseapp'@'localhost' IDENTIFIED BY 'changeme'; GRANT ALL PRIVILEGES ON course_registration.* TO 'courseapp'@'localhost';"


### 2. Configure the server

Open server/.env and replace the DB_USER and DB_PASSWORD fields with your
MariaDB username and password (for example, the user created above).


### 3. Build and run the app

  cd client
  npm install
  npm run build
  cd ../server
  npm install
  npm start

Go to http://localhost:3001 in your browser.
