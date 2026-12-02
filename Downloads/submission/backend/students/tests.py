from datetime import date, timedelta

from django.urls import reverse
from rest_framework.test import APITestCase

from departments.models import Department
from students.models import Student


def dept_payload(**kw):
    data = dict(department_name="Computer Science", department_code="cs", description="",
                hod_name="Dr. A", email="cs@college.edu", contact_number="9876543210",
                established_date="2000-01-01", is_active=True)
    data.update(kw)
    return data


class ApiTests(APITestCase):
    def setUp(self):
        self.dept = Department.objects.create(
            department_name="Mechanical", department_code="ME", hod_name="Dr. B",
            email="me@college.edu", contact_number="9876543211", established_date=date(1999, 1, 1))
        self.inactive = Department.objects.create(
            department_name="Biotech", department_code="BT", hod_name="Dr. C", email="bt@college.edu",
            contact_number="9876543212", established_date=date(2005, 1, 1), is_active=False)

    def student(self, **kw):
        data = dict(roll_number="R001", first_name="Asha", last_name="Rao", email="asha@x.com",
                    phone_number="9123456789", date_of_birth="2004-05-05", gender="Female",
                    address="Mumbai", admission_date="2023-07-01", course_name="B.Tech",
                    percentage="81.5", student_status="Active", department=self.dept.pk)
        data.update(kw)
        return data

    # ---- departments
    def test_department_create_and_code_uppercased(self):
        r = self.client.post("/api/departments/", dept_payload(), format="json")
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.data["department_code"], "CS")
        self.assertEqual(r.data["student_count"], 0)

    def test_department_duplicates_and_invalid(self):
        self.client.post("/api/departments/", dept_payload(), format="json")
        r = self.client.post("/api/departments/", dept_payload(), format="json")
        self.assertEqual(r.status_code, 400)
        for field in ("department_name", "department_code", "email"):
            self.assertIn(field, r.data)
        r = self.client.post("/api/departments/", dept_payload(
            department_name="X", department_code="X1", email="bad", contact_number="123",
            established_date=str(date.today() + timedelta(days=1))), format="json")
        self.assertEqual(r.status_code, 400)
        for field in ("email", "contact_number", "established_date"):
            self.assertIn(field, r.data)

    def test_department_search_filter_and_students_list(self):
        Student.objects.create(**{**self.student(department=self.dept.pk), "department": self.dept,
                                  "date_of_birth": date(2004, 5, 5), "admission_date": date(2023, 7, 1)})
        self.assertEqual(len(self.client.get("/api/departments/?search=mech").data), 1)
        self.assertEqual(len(self.client.get("/api/departments/?is_active=true").data), 1)
        self.assertEqual(len(self.client.get("/api/departments/?is_active=false").data), 1)
        self.assertEqual(self.client.get("/api/departments/?is_active=maybe").status_code, 400)
        self.assertEqual(self.client.get(f"/api/departments/{self.dept.pk}/").data["student_count"], 1)
        self.assertEqual(len(self.client.get(f"/api/departments/{self.dept.pk}/students/").data), 1)

    def test_department_delete_blocked_when_students_exist(self):
        self.client.post("/api/students/", self.student(), format="json")
        r = self.client.delete(f"/api/departments/{self.dept.pk}/")
        self.assertEqual(r.status_code, 400)
        self.assertIn("detail", r.data)
        self.assertTrue(Department.objects.filter(pk=self.dept.pk).exists())
        self.assertEqual(self.client.delete(f"/api/departments/{self.inactive.pk}/").status_code, 204)

    # ---- students
    def test_student_create_ok_and_duplicates(self):
        r = self.client.post("/api/students/", self.student(), format="json")
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.data["department_name"], "Mechanical")
        r = self.client.post("/api/students/", self.student(), format="json")
        self.assertEqual(r.status_code, 400)
        self.assertIn("roll_number", r.data)
        self.assertIn("email", r.data)

    def test_student_validation_rules(self):
        cases = {
            "email": dict(email="nope"),
            "phone_number": dict(phone_number="12345"),
            "percentage": dict(percentage="100.5"),
            "date_of_birth": dict(date_of_birth=str(date.today() - timedelta(days=365 * 10))),
            "admission_date": dict(admission_date=str(date.today() + timedelta(days=2))),
            "department": dict(department=self.inactive.pk),
        }
        for field, bad in cases.items():
            r = self.client.post("/api/students/", self.student(**bad), format="json")
            self.assertEqual(r.status_code, 400, field)
            self.assertIn(field, r.data, field)
        r = self.client.post("/api/students/", self.student(percentage="-1"), format="json")
        self.assertEqual(r.status_code, 400)
        r = self.client.post("/api/students/", self.student(department=9999), format="json")
        self.assertIn("department", r.data)

    def test_transfer_patch_and_inactive_current_department(self):
        target = Department.objects.create(
            department_name="Civil", department_code="CE", hod_name="Dr. D", email="ce@college.edu",
            contact_number="9876543213", established_date=date(1990, 1, 1))
        sid = self.client.post("/api/students/", self.student(), format="json").data["id"]
        r = self.client.patch(f"/api/students/{sid}/", {"department": target.pk}, format="json")
        self.assertEqual((r.status_code, r.data["department"]), (200, target.pk))
        r = self.client.patch(f"/api/students/{sid}/", {"department": self.inactive.pk}, format="json")
        self.assertEqual(r.status_code, 400)
        # deactivate current department: student can still be edited without moving
        target.is_active = False
        target.save()
        r = self.client.patch(f"/api/students/{sid}/", {"course_name": "M.Tech"}, format="json")
        self.assertEqual(r.status_code, 200)
        r = self.client.put(f"/api/students/{sid}/", self.student(department=target.pk, course_name="MBA"), format="json")
        self.assertEqual(r.status_code, 200)

    def test_student_search_filters_delete(self):
        self.client.post("/api/students/", self.student(), format="json")
        self.client.post("/api/students/", self.student(
            roll_number="R002", email="b@x.com", first_name="Ben", last_name="Ito",
            student_status="Graduated"), format="json")
        self.assertEqual(len(self.client.get("/api/students/?search=asha rao").data), 1)
        self.assertEqual(len(self.client.get("/api/students/?search=R002").data), 1)
        self.assertEqual(len(self.client.get("/api/students/?status=Graduated").data), 1)
        self.assertEqual(len(self.client.get(f"/api/students/?department={self.dept.pk}").data), 2)
        self.assertEqual(self.client.get("/api/students/?status=Bogus").status_code, 400)
        sid = self.client.get("/api/students/?search=R002").data[0]["id"]
        self.assertEqual(self.client.delete(f"/api/students/{sid}/").status_code, 204)
        self.assertEqual(self.client.get(f"/api/students/{sid}/").status_code, 404)

    def test_dashboard_and_status_codes(self):
        self.client.post("/api/students/", self.student(), format="json")
        self.client.post("/api/students/", self.student(
            roll_number="R002", email="b@x.com", student_status="Inactive"), format="json")
        d = self.client.get("/api/dashboard/summary/").data
        self.assertEqual((d["total_departments"], d["total_students"], d["active_students"],
                          d["inactive_students"]), (2, 2, 1, 1))
        self.assertEqual(d["department_wise_counts"][0]["student_count"], 2)
        self.assertEqual(self.client.put("/api/dashboard/summary/", {}, format="json").status_code, 405)
        self.assertEqual(self.client.get("/api/nothing/").status_code, 404)
