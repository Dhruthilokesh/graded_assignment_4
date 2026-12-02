from django.db.models import Count, Q
from django.db.models.deletion import ProtectedError
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from students.serializers import StudentSerializer

from .models import Department
from .serializers import DepartmentSerializer

TRUE = {"true", "1", "yes"}
FALSE = {"false", "0", "no"}


class DepartmentViewSet(viewsets.ModelViewSet):
    """CRUD for departments. ?search=name/code, ?is_active=true|false."""
    serializer_class = DepartmentSerializer

    def get_queryset(self):
        qs = Department.objects.annotate(students_total=Count("students")).order_by("department_name")
        params = self.request.query_params
        search = params.get("search", "").strip()
        if search:
            qs = qs.filter(Q(department_name__icontains=search) | Q(department_code__icontains=search))
        flag = params.get("is_active", "").strip().lower()
        if flag in TRUE:
            qs = qs.filter(is_active=True)
        elif flag in FALSE:
            qs = qs.filter(is_active=False)
        elif flag:
            raise ValidationError({"is_active": "Use true or false."})
        return qs

    def destroy(self, request, *args, **kwargs):
        department = self.get_object()
        count = department.students.count()
        if count:
            return Response(
                {"detail": f'Cannot delete "{department.department_name}": {count} student(s) are '
                           f"assigned to it. Transfer or remove them first."},
                status=status.HTTP_400_BAD_REQUEST)
        try:
            department.delete()
        except ProtectedError:
            return Response({"detail": "Department has associated students and cannot be deleted."},
                            status=status.HTTP_400_BAD_REQUEST)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["get"])
    def students(self, request, pk=None):
        """GET /api/departments/{id}/students/"""
        department = self.get_object()
        qs = department.students.select_related("department").order_by("roll_number")
        return Response(StudentSerializer(qs, many=True).data)
