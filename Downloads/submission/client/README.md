# StudentManagementClient
Separate Django project that only serves templates and static CSS/JS (no models, no database).
All data comes from the API through the JavaScript Fetch API (`static/js/api.js`).
Quick start: `pip install -r requirements.txt` -> `python manage.py runserver 8001` -> open http://127.0.0.1:8001/ (backend must be running on port 8000; override with `API_BASE_URL`).
