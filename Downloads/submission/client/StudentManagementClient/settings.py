"""Settings for StudentManagementClient. No models and NO database: all data comes from the API."""
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "client-dev-only-key")
DEBUG = os.environ.get("DJANGO_DEBUG", "True").lower() == "true"
ALLOWED_HOSTS = ["127.0.0.1", "localhost"]

# Base URL of the REST API (configurable via environment).
API_BASE_URL = os.environ.get("API_BASE_URL", "http://127.0.0.1:8000/api")

INSTALLED_APPS = [
    "django.contrib.staticfiles",
    "portal",
]
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.middleware.common.CommonMiddleware",
]
ROOT_URLCONF = "StudentManagementClient.urls"
WSGI_APPLICATION = "StudentManagementClient.wsgi.application"

TEMPLATES = [{
    "BACKEND": "django.template.backends.django.DjangoTemplates",
    "DIRS": [BASE_DIR / "templates"],
    "APP_DIRS": True,
    "OPTIONS": {"context_processors": [
        "django.template.context_processors.request",
        "portal.context_processors.api_config",
    ]},
}]

DATABASES = {}  # the client never touches MySQL (or any database)

STATIC_URL = "static/"
STATICFILES_DIRS = [BASE_DIR / "static"]
LANGUAGE_CODE = "en-us"
USE_TZ = True
