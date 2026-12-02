# Student & Department Management System

Two independent Django projects:

| Folder | Project | Port | Role |
|---|---|---|---|
| `backend/` | **StudentManagementProject** | 8000 | Django 6 + DRF REST API, models, validation, **MySQL** |
| `client/`  | **StudentManagementClient**  | 8001 | Serves HTML/CSS/JS screens; talks to the API with the **JavaScript Fetch API** only (no models, no database) |
| `postman/` | Postman collection (46 requests, success and failure cases with tests) | | |

Requirements: Python 3.12+, MySQL 8.0.16+ (check constraints), a browser.

## 1. Create the MySQL database
Run `backend/setup_mysql.sql` in MySQL Workbench (or `mysql -u root -p < backend/setup_mysql.sql`). It creates `student_management_db` (utf8mb4).

## 2. Backend (API) - http://127.0.0.1:8000
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows   (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env          # macOS/Linux: cp .env.example .env   -> then put your MySQL user/password in .env
python manage.py migrate        # migration files are included (departments/0001, students/0001)
python manage.py seed_demo      # optional: demo departments + 36 students for the dashboard
python manage.py runserver 8000
```
Credentials live only in `.env` (git-ignored). `requirements.txt` uses pure-Python PyMySQL; if you install `mysqlclient` it is used automatically.

## 3. Client - http://127.0.0.1:8001
```bash
cd client
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver 8001
```
Open **http://127.0.0.1:8001/**. API URL defaults to `http://127.0.0.1:8000/api`; override with the `API_BASE_URL` environment variable.

## 4. Testing
* **Automated (backend):** `cd backend && python manage.py test` - 9 tests covering validation, duplicates, inactive-department rules, protected delete, transfer, search/filters, dashboard, 404/405. (Needs MySQL permission to create `test_student_management_db`.)
* **Postman:** import `postman/StudentManagementSystem.postman_collection.json`, run it with the Collection Runner (backend running). Each request has tests; names starting with `FAIL` assert expected 400/404/405 responses. Variables are generated automatically so it is re-runnable.
* **Browser end-to-end:** dashboard -> add department -> register student (dropdown shows active departments only) -> search/filter -> edit -> transfer -> delete; try deleting a department with students (blocked with a clear message) and stop the backend to see the offline error states.
* **Verify MySQL schema:** in Workbench run `SHOW CREATE TABLE students_student;` - shows PK, unique keys, FK to `departments_department` and the `student_percentage_between_0_and_100` CHECK.
* **Screenshots:** capture them into `screenshots/` for your submission (dashboard, department list/form, student list/registration/profile, Postman run).

## 5. API summary
`/api/departments/` (GET, POST) · `/api/departments/{id}/` (GET, PUT, PATCH, DELETE) · `/api/departments/{id}/students/` · `?search=` `?is_active=true|false` · `/api/students/` (same CRUD) with `?search=` (name or roll) `?department=` `?status=` · `/api/dashboard/summary/`.
Status codes: 200, 201, 204, 400 (validation / protected delete, field-specific errors), 404, 405; unexpected errors return a safe JSON 500 without stack traces.

## 6. Design decisions
* **Deactivated department:** existing students stay assigned (no data loss). A student can still be edited while remaining in an inactive department, but creating a student or *moving* one into an inactive department is rejected. The edit form and profile page flag this clearly.
* **Delete rule:** `ForeignKey(on_delete=PROTECT)` plus an explicit API check returning 400 with the student count.
* **Validation lives in the backend** (serializers + model constraints/validators); client checks are only for usability. Department codes are stored uppercase; phone numbers are text.
* **No pagination:** lists return plain arrays to keep the client simple for this dataset size.
* **Dashboard** is 100% API-driven (KPIs, department bars, status donut, latest registrations); nothing is hardcoded. Dropdowns are loaded from `/api/departments/`.
* **Safe rendering:** every user-provided value passes through an HTML escaper or `textContent`.
