import re
from datetime import date

from rest_framework import serializers

from departments.models import Department

from .models import Student

PHONE_RE = re.compile(r"^\d{10}$")
MIN_AGE = 16


def calculate_age(born, today=None):
    today = today or date.today()
    return today.year - born.year - ((today.month, today.day) < (born.month, born.day))


class StudentSerializer(serializers.ModelSerializer):
    department = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all(),
        error_messages={"does_not_exist": "Selected department does not exist.",
                        "incorrect_type": "Department must be a valid department id.",
                        "required": "Department is required.",
                        "null": "Department is required."})
    department_name = serializers.CharField(source="department.department_name", read_only=True)
    department_code = serializers.CharField(source="department.department_code", read_only=True)
    department_is_active = serializers.BooleanField(source="department.is_active", read_only=True)
    full_name = serializers.CharField(read_only=True)
    percentage = serializers.DecimalField(
        max_digits=5, decimal_places=2, min_value=0, max_value=100,
        error_messages={"min_value": "Percentage must be between 0 and 100.",
                        "max_value": "Percentage must be between 0 and 100.",
                        "invalid": "Enter a valid percentage."})

    class Meta:
        model = Student
        fields = ["id", "roll_number", "first_name", "last_name", "full_name", "email", "phone_number",
                  "date_of_birth", "gender", "address", "admission_date", "course_name", "percentage",
                  "student_status", "department", "department_name", "department_code",
                  "department_is_active", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]

    def validate_email(self, value):
        return value.strip().lower()

    def validate_phone_number(self, value):
        if not PHONE_RE.match(value):
            raise serializers.ValidationError("Phone number must be exactly 10 digits.")
        return value

    def validate_date_of_birth(self, value):
        if value > date.today():
            raise serializers.ValidationError("Date of birth cannot be in the future.")
        if calculate_age(value) < MIN_AGE:
            raise serializers.ValidationError(f"Student must be at least {MIN_AGE} years old.")
        return value

    def validate_admission_date(self, value):
        if value > date.today():
            raise serializers.ValidationError("Admission date cannot be in the future.")
        return value

    def validate_department(self, department):
        # Creating, or moving to a different department => it must be active.
        # Keeping the current (possibly later-deactivated) department is allowed.
        unchanged = self.instance is not None and self.instance.department_id == department.pk
        if not unchanged and not department.is_active:
            raise serializers.ValidationError(
                "Only active departments can be selected for admissions or transfers.")
        return department

    def validate(self, attrs):
        dob = attrs.get("date_of_birth", getattr(self.instance, "date_of_birth", None))
        admitted = attrs.get("admission_date", getattr(self.instance, "admission_date", None))
        if dob and admitted and admitted <= dob:
            raise serializers.ValidationError({"admission_date": "Admission date must be after the date of birth."})
        return attrs
