from django.db.models import Count, Q
from rest_framework import viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from departments.models import Department

from .models import Student
from .serializers import StudentSerializer


class StudentViewSet(viewsets.ModelViewSet):
    """CRUD for students. ?search=name/roll, ?department=<id>, ?status=Active|Inactive|Graduated."""
    serializer_class = StudentSerializer

    def get_queryset(self):
        qs = Student.objects.select_related("department").order_by("roll_number")
        params = self.request.query_params

        for term in params.get("search", "").split():
            qs = qs.filter(Q(first_name__icontains=term) | Q(last_name__icontains=term)
                           | Q(roll_number__icontains=term))

        department = params.get("department", "").strip()
        if department:
            if not department.isdigit():
                raise ValidationError({"department": "Department must be a numeric id."})
            qs = qs.filter(department_id=int(department))

        status_value = params.get("status", "").strip()
        if status_value:
            valid = {s.lower(): s for s in Student.Status.values}
            if status_value.lower() not in valid:
                raise ValidationError({"status": f"Status must be one of: {', '.join(Student.Status.values)}."})
            qs = qs.filter(student_status=valid[status_value.lower()])
        return qs


class DashboardSummaryView(APIView):
    """GET /api/dashboard/summary/ - every dashboard figure is computed live from MySQL."""

    def get(self, request):
        S = Student.Status
        totals = Student.objects.aggregate(
            total=Count("id"),
            active=Count("id", filter=Q(student_status=S.ACTIVE)),
            inactive=Count("id", filter=Q(student_status=S.INACTIVE)),
            graduated=Count("id", filter=Q(student_status=S.GRADUATED)))
        dept_counts = list(
            Department.objects.annotate(student_count=Count("students"))
            .order_by("-student_count", "department_name")
            .values("id", "department_name", "department_code", "is_active", "student_count"))
        recent = [{
            "id": s.id, "roll_number": s.roll_number, "full_name": s.full_name,
            "department_name": s.department.department_name, "student_status": s.student_status,
            "admission_date": s.admission_date,
        } for s in Student.objects.select_related("department").order_by("-created_at", "-id")[:5]]
        return Response({
            "total_departments": len(dept_counts),
            "active_departments": sum(1 for d in dept_counts if d["is_active"]),
            "inactive_departments": sum(1 for d in dept_counts if not d["is_active"]),
            "total_students": totals["total"],
            "active_students": totals["active"],
            "inactive_students": totals["inactive"],
            "graduated_students": totals["graduated"],
            "department_wise_counts": dept_counts,
            "recent_students": recent,
        })
