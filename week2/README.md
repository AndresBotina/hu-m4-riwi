# University Academic Management System

This project implements a relational database to manage the academic information of an educational institution. It ensures data integrity and facilitates the analysis of academic performance using MySQL.

---

## Objective
Design and implement the `gestion_academica_universidad` database, applying best practices in relational modeling and SQL to:
* **Manage** academic information.
* **Control** enrollments and grades.
* **Analyze** student performance.
* **Ensure** data security and consistency.

---

## System Structure

### Main Entities
1.  **Students:** Personal and academic records.
2.  **Faculty:** Professional information and years of experience.
3.  **Courses:** Subjects taught by faculty members.
4.  **Enrollments:** Bridge table resolving the many-to-many relationship between students and courses.



---

## Implemented Features

### 1. Database Schema & Constraints
Creation of tables with strict integrity rules:
- `PRIMARY KEY` & `FOREIGN KEY` for relationships.
- `NOT NULL` for mandatory fields.
- `UNIQUE` for identifications and codes.
- `CHECK` constraints for grades and experience values.

### 2. Academic Queries (DQL)
- **JOINs:** Relational data retrieval.
- **Aggregations:** Averages by course using `GROUP BY` and `AVG`.
- **Filters:** Advanced filtering using `HAVING` and `COUNT`.
- **Advanced Analysis:** Subqueries to identify high-performing students.

### 3. Database Administration
- **Views:** `vista_historial_academico` for simplified reporting.
- **Security (DCL):** Access control with `GRANT` and `REVOKE` for the `revisor_academico` role.
- **Transactions (TCL):** Data safety using `BEGIN`, `SAVEPOINT`, `ROLLBACK`, and `COMMIT`.

---

## How to Run
1. Open your MySQL console.
2. Create the database: `CREATE DATABASE gestion_academica_universidad;`.
3. Run the script: `SOURCE script.sql;`.

---
**Author:** [Your Name]  
**Course:** Database Management I