# Student Records CRUD
Team motto: Learn together, build together, succeed together.

## Team Mottos

- Learn together, build together, succeed together.
- Bugs fear us.

Team motto: Live your life to the fullest

A web app to Create, Read, Update and Delete student records (name, course, year level).
The frontend uses HTML, CSS and JavaScript (`fetch()`, no page reloads). The backend uses PHP with PDO and MySQL, and returns JSON.

## Team Members and Roles


| Member | Name                        | Role                        | Files                                                        |
| ------ | --------------------------- | --------------------------- | ------------------------------------------------------------ |
| 1      | (Bautista, Lawrence Jr. C.) | Team Leader: setup and docs | index.html, README.md, database/\*, config/db.php, js/api.js |
| 2      | (Batacan, Elaine Grace S.)  | Create                      | api/create.php, js/create.js                                 |
| 3      | (Beato, Jerome Ivan P.)     | Read and search             | api/read.php, js/read.js                                     |
| 4      | (Bella, Ralph Kenneth D.)   | Update                      | api/update.php, js/update.js                                 |
| 5      | (Bernal, Mars Jairus G.)    | Delete and styling          | api/delete.php, js/delete.js, css/style.css                  |

## Requirements

- Docker Desktop
- Git
- VS Code (or any code editor)

## Setup

### 1. Clone the project

Clone it inside the Docker `src` folder:

```
cd C:\docker-php83\src
git clone https://github.com/lawbautista1007-prog/students-record-crud.git student-records-crud
```

### 2. Start Docker

In `C:\docker-php83`:

```
docker compose up -d
```

This starts three services:

| Service    | URL                                      |
| ---------- | ---------------------------------------- |
| PHP app    | http://localhost:8083                    |
| phpMyAdmin | http://localhost:8081                    |
| MySQL      | host `db` (port 3307 from your computer) |

### 3. Import the database

1. Open http://localhost:8081.
2. Go to the **Import** tab, choose `database/database.sql`, and click **Import**.
3. (Optional) Import `database/seed.sql` the same way to add 5 sample students.
4. Check that `student_records` appears in the left sidebar, with a `students` table inside.

### 4. Configure the connection

Open `config/db.php` and make sure it matches your `docker-compose.yml`:

```php
$host = 'db';
$dbname = 'student_records';
$user = 'root';
$pass = 'rootpassword';
```

### 5. Run the app

Open http://localhost:8083/student-records-crud/

## API

All endpoints are in `api/` and return JSON like `{ "success": true, "data": ... }`.

| File       | Method | Body / Query                     | Result                   |
| ---------- | ------ | -------------------------------- | ------------------------ |
| create.php | POST   | `{name, course, year_level}`     | 201 with the new `id`    |
| read.php   | GET    | optional `?search=`              | `data`: list of students |
| update.php | PUT    | `{id, name, course, year_level}` | student updated          |
| delete.php | DELETE | `{id}`                           | student deleted          |

## Git Workflow

- `main` is protected. Nobody pushes to it directly.
- Each member works on their own branch (`feature/create`, `feature/read`, `feature/update`, `feature/delete`).
- Make at least 3 commits per member, then open a pull request. One teammate approves before merging.

## Troubleshooting

- **"Database connection failed":** check `$host`, `$user` and `$pass` in `config/db.php`, and confirm the `db` container is running with `docker ps`.
- **Blank or 404 page:** make sure the project is inside `C:\docker-php83\src\student-records-crud`.
