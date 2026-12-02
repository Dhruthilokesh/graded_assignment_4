"""Optional demo data so the dashboard has something to show:  python manage.py seed_demo"""
import random
from datetime import date, timedelta

from django.core.management.base import BaseCommand

from departments.models import Department
from students.models import Student

DEPARTMENTS = [
    ("Computer Science", "CS", "Dr. Meera Iyer", 1998, True),
    ("Electronics and Communication", "ECE", "Dr. Rahul Menon", 2001, True),
    ("Mechanical Engineering", "ME", "Dr. Anil Kulkarni", 1995, True),
    ("Civil Engineering", "CE", "Dr. Sunita Rao", 1994, True),
    ("Business Administration", "BBA", "Dr. Farhan Qureshi", 2006, True),
    ("Biotechnology", "BT", "Dr. Kavita Nair", 2012, False),
]
FIRST = ["Aarav", "Diya", "Vihaan", "Ananya", "Arjun", "Isha", "Kabir", "Riya", "Rohan", "Saanvi",
         "Aditya", "Meera", "Karan", "Priya", "Neel", "Tara", "Yash", "Zoya", "Dev", "Nisha"]
LAST = ["Sharma", "Patel", "Desai", "Mehta", "Kapoor", "Joshi", "Nair", "Reddy", "Singh", "Khan"]
COURSES = {"CS": "B.Tech Computer Science", "ECE": "B.Tech Electronics", "ME": "B.Tech Mechanical",
           "CE": "B.Tech Civil", "BBA": "BBA", "BT": "B.Tech Biotechnology"}


class Command(BaseCommand):
    help = "Insert demo departments and students (safe to re-run)."

    def handle(self, *args, **options):
        rng = random.Random(42)
        depts = []
        for name, code, hod, year, active in DEPARTMENTS:
            dept, _ = Department.objects.get_or_create(
                department_code=code,
                defaults=dict(department_name=name, hod_name=hod, email=f"{code.lower()}@college.edu",
                              contact_number=f"98{rng.randint(10000000, 99999999)}",
                              established_date=date(year, 6, 1), is_active=active,
                              description=f"Department of {name}."))
            depts.append(dept)
        created = 0
        for i in range(1, 37):
            dept = rng.choices(depts, weights=[10, 8, 6, 5, 4, 2])[0]
            roll = f"{dept.department_code}2025{i:03d}"
            if Student.objects.filter(roll_number=roll).exists():
                continue
            first, last = rng.choice(FIRST), rng.choice(LAST)
            Student.objects.create(
                roll_number=roll, first_name=first, last_name=last,
                email=f"{first.lower()}.{last.lower()}{i}@student.edu",
                phone_number=f"9{rng.randint(100000000, 999999999)}",
                date_of_birth=date(2002, 1, 1) + timedelta(days=rng.randint(0, 2000)),
                gender=rng.choice(["Male", "Female", "Other"]) if i % 9 == 0 else ("Male" if i % 2 else "Female"),
                address=f"{rng.randint(1, 99)} Park Street, Mumbai",
                admission_date=date(2022, 7, 1) + timedelta(days=rng.randint(0, 1100)),
                course_name=COURSES[dept.department_code], percentage=round(rng.uniform(52, 96), 2),
                student_status=rng.choices(["Active", "Inactive", "Graduated"], [70, 12, 18])[0],
                department=dept)
            created += 1
        self.stdout.write(self.style.SUCCESS(f"Seed complete: {created} new students."))
