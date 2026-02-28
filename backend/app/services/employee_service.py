from sqlalchemy.orm import Session
from app.repositories.employee_repository import search_employees

def search_employee_service(db: Session, search: str):
    if not search or not search.strip():
        raise ValueError("Search query cannot be empty")

    return search_employees(db, search.strip())