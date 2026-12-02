from django.urls import path

from . import views

urlpatterns = [
    path("", views.dashboard, name="dashboard"),
    path("departments/", views.department_list, name="department-list"),
    path("departments/add/", views.department_form, name="department-add"),
    path("departments/<int:pk>/", views.department_detail, name="department-detail"),
    path("departments/<int:pk>/edit/", views.department_form, name="department-edit"),
    path("students/", views.student_list, name="student-list"),
    path("students/register/", views.student_form, name="student-register"),
    path("students/<int:pk>/", views.student_profile, name="student-profile"),
    path("students/<int:pk>/edit/", views.student_form, name="student-edit"),
]
