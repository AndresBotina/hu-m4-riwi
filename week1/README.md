# Vida Sana Hospital - Database

Design of a normalized relational database (3NF) for managing patients, physicians, and appointments.

## Delivery Content
* **ERD.pdf**: Entity-Relationship Diagram.

* **RelationalModel.pdf**: Table schema and data types.

* **script.sql**: MySQL console commands.

## Technical Specifications
* **Normalization:** Applied up to **3rd Normal Form**.

* **Integrity:** Use of `NOT NULL` for required data and `UNIQUE` for diagnoses to ensure a 1:1 relationship with appointments.

* **Specialties:** Separate table to avoid data duplication.

## Console Script
```sql
` ...


` -- Specialties, Patients, Doctors, Appointments, and Diagnoses created with foreign keys.

- See the script.sql file for the complete code.