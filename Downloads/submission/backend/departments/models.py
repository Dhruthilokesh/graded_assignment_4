from django.core.validators import RegexValidator
from django.db import models

phone_validator = RegexValidator(r"^\d{10}$", "Contact number must be exactly 10 digits.")


class Department(models.Model):
    department_name = models.CharField(
        max_length=100, unique=True,
        error_messages={"unique": "A department with this name already exists."})
    department_code = models.CharField(
        max_length=10, unique=True,
        error_messages={"unique": "A department with this code already exists."})
    description = models.TextField(blank=True, default="")
    hod_name = models.CharField(max_length=100)
    email = models.EmailField(
        unique=True, error_messages={"unique": "A department with this email already exists."})
    contact_number = models.CharField(max_length=10, validators=[phone_validator])
    established_date = models.DateField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["department_name"]

    def __str__(self):
        return f"{self.department_code} - {self.department_name}"
