import re
from datetime import date

from rest_framework import serializers

from .models import Department

CODE_RE = re.compile(r"^[A-Z0-9_-]+$")
PHONE_RE = re.compile(r"^\d{10}$")


class DepartmentSerializer(serializers.ModelSerializer):
    student_count = serializers.SerializerMethodField()

    class Meta:
        model = Department
        fields = ["id", "department_name", "department_code", "description", "hod_name", "email",
                  "contact_number", "established_date", "is_active", "student_count",
                  "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]

    def get_student_count(self, obj):
        annotated = getattr(obj, "students_total", None)
        return annotated if annotated is not None else obj.students.count()

    def validate_department_name(self, value):
        return " ".join(value.split())

    def validate_department_code(self, value):
        value = value.strip().upper()
        if not CODE_RE.match(value):
            raise serializers.ValidationError("Code may contain only letters, digits, hyphen and underscore.")
        qs = Department.objects.filter(department_code__iexact=value)
        if self.instance is not None:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError("A department with this code already exists.")
        return value

    def validate_email(self, value):
        return value.strip().lower()

    def validate_contact_number(self, value):
        if not PHONE_RE.match(value):
            raise serializers.ValidationError("Contact number must be exactly 10 digits.")
        return value

    def validate_established_date(self, value):
        if value > date.today():
            raise serializers.ValidationError("Established date cannot be in the future.")
        return value
