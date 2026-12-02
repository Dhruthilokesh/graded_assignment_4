from django.core.validators import MaxValueValidator, MinValueValidator, RegexValidator
from django.db import models
from django.db.models import Q

from departments.models import Department

phone_validator = RegexValidator(r"^\d{10}$", "Phone number must be exactly 10 digits.")


class Student(models.Model):
    class Gender(models.TextChoices):
        MALE = "Male", "Male"
        FEMALE = "Female", "Female"
        OTHER = "Other", "Other"

    class Status(models.TextChoices):
        ACTIVE = "Active", "Active"
        INACTIVE = "Inactive", "Inactive"
        GRADUATED = "Graduated", "Graduated"

    roll_number = models.CharField(
        max_length=20, unique=True,
        error_messages={"unique": "A student with this roll number already exists."})
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(
        unique=True, error_messages={"unique": "A student with this email already exists."})
    phone_number = models.CharField(max_length=10, validators=[phone_validator])
    date_of_birth = models.DateField()
    gender = models.CharField(max_length=10, choices=Gender.choices)
    address = models.TextField()
    admission_date = models.DateField()
    course_name = models.CharField(max_length=100)
    percentage = models.DecimalField(
        max_digits=5, decimal_places=2,
        validators=[MinValueValidator(0), MaxValueValidator(100)])
    student_status = models.CharField(max_length=10, choices=Status.choices, default=Status.ACTIVE)
    department = models.ForeignKey(Department, on_delete=models.PROTECT, related_name="students")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["roll_number"]
        constraints = [
            models.CheckConstraint(
                condition=Q(percentage__gte=0) & Q(percentage__lte=100),
                name="student_percentage_between_0_and_100"),
        ]

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"

    def __str__(self):
        return f"{self.roll_number} - {self.full_name}"
