from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path

from students.views import DashboardSummaryView

handler404 = "StudentManagementProject.exceptions.json_not_found"


def api_root(request):
    return JsonResponse({
        "departments": "/api/departments/",
        "students": "/api/students/",
        "dashboard_summary": "/api/dashboard/summary/",
    })


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", api_root),
    path("api/dashboard/summary/", DashboardSummaryView.as_view(), name="dashboard-summary"),
    path("api/", include("departments.urls")),
    path("api/", include("students.urls")),
]
