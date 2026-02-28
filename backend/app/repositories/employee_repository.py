from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.models.employee import Employee

def search_employees(db: Session, search: str):
    search_pattern = f"%{search}%"

    return (
        db.query(Employee)
        .filter(
            or_(
                Employee.name.ilike(search_pattern),
                Employee.department.ilike(search_pattern)
            )
        )
        .limit(50)  # Prevent large dataset return
        .all()
    )