---
title: "Patient database web app (PHP + MySQL)"
date: 2024-12-15
summary: "A small PHP web app for my databases course at Western that lists, adds, edits and deletes patients in a MySQL hospital database, with reports on doctors and nurses."
status: done
difficulty: beginner
tags: [php, mysql, sql, web]
repo: https://github.com/Jawlt/Patient-Database-Management
---

## What it is
An assignment for my databases course (CS 3319) at Western. We were given a MySQL hospital database with doctors, patients, nurses and nurse work hours. The job was to build a web front end in PHP that runs real SQL queries against it.

## The app
A main menu links to seven pages:

![Main Menu](images/paitent-database-management/paitent-database-management.png)

- **List patients:** every patient with their doctor's name, height and weight shown in metric and imperial units. You can sort by first or last name, ascending or descending.
![Paitent List](images/paitent-database-management/paitent-database-management-1.png)

- **Add a patient:** a form with a dropdown of doctors. It rejects an OHIP number that already exists.

- **Delete a patient:** removes a patient by OHIP number, after checking that number exists.

- **Modify weight:** updates a patient's weight, entered in kg or lbs (lbs are converted to kg before saving).

- **Doctors with no patients** and **doctors and their patients:** two reports on who treats whom.

- **Nurse details:** pick a nurse to see their supervisor, the doctors they work for, hours per doctor, and total hours.
![Nurse Details](images/paitent-database-management/paitent-database-management-2.png)

## What I built
- 7 PHP pages plus a shared database connection file and one stylesheet.

- SQL for each page: `LEFT JOIN`s for the lists, a `NOT IN` subquery for doctors with no patients, a self-lookup for a nurse's supervisor, and `SUM()` for total hours.

- Input checks before writing, like duplicate OHIP numbers on add and missing ones on delete or edit.

- The database schema and sample data (4 tables with primary and foreign keys) are included as a `.sql` file.

## What I learned
- How to connect a web page to MySQL with PHP and show query results as HTML tables.

- Writing joins and subqueries to answer questions across several related tables.

- Using foreign keys to keep data consistent, for example a patient can only be linked to a doctor who exists.

- Looking back with a security pov, the queries insert user input straight into the SQL. Prepared statements would protect against SQL injection, and I'd use them next time.