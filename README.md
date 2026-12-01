# Student Records CRUD

A web app to Create, Read, Update and Delete student records (name, course, year level).
Frontend: HTML, CSS, vanilla JavaScript (`fetch()`, no page reloads). Backend: PHP + PDO + MySQL, returning JSON.

## Setup
1. Clone into `C:\docker-php83\src\student-records-crud`.
2. Start the Docker stack, then import `database/database.sql` (and optionally `database/seed.sql`) via phpMyAdmin or the MySQL CLI.
3. Check `config/db.php` - if MySQL runs in its own container, change `$host` from `localhost` to that service name (e.g. `db` or `mysql`).
4. Open http://localhost:8083/student-records-crud/

## API (all return JSON `{ success, message?, data? }`)
| File | Method | Body / Query | Result |
|---|---|---|---|
| api/create.php | POST | `{name, course, year_level}` | 201 + new `id` |
| api/read.php | GET | optional `?search=` | `data`: array of students |
| api/update.php | PUT | `{id, name, course, year_level}` | updated |
| api/delete.php | DELETE | `{id}` | deleted |

## Team
| Member | Files |
|---|---|
| 1 | index.html, README.md, database/*, config/db.php, js/api.js |
| 2 | api/create.php, js/create.js |
| 3 | api/read.php, js/read.js |
| 4 | api/update.php, js/update.js |
| 5 | api/delete.php, js/delete.js, css/style.css |
