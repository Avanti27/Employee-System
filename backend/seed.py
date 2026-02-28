from datetime import date
from app.database import SessionLocal
from app.models.employee import Employee

def seed_data():
    db = SessionLocal()

    employees = [
        Employee(
            name="Rahul Sharma",
            email="rahul.sharma@example.com",
            department="Engineering",
            designation="Backend Developer",
            date_of_joining=date(2022, 5, 10),
        ),
        Employee(
            name="Priya Mehta",
            email="priya.mehta@example.com",
            department="HR",
            designation="HR Manager",
            date_of_joining=date(2021, 3, 15),
        ),
        Employee(
            name="Amit Verma",
            email="amit.verma@example.com",
            department="Engineering",
            designation="Frontend Developer",
            date_of_joining=date(2023, 1, 5),
        ),
        Employee(
            name="Sneha Patil",
            email="sneha.patil@example.com",
            department="Finance",
            designation="Accountant",
            date_of_joining=date(2020, 8, 20),
        ),
    ]

    db.add_all(employees)
    db.commit()
    db.close()

    print("✅ Sample employees inserted successfully!")

if __name__ == "__main__":
    seed_data()