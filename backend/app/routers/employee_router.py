from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.employee_schema import EmployeeResponse
from app.services.employee_service import search_employee_service

router = APIRouter(prefix="/employees", tags=["Employees"])

@router.get("/", response_model=list[EmployeeResponse])
def search_employees(
    search: str = Query(..., min_length=1),
    db: Session = Depends(get_db)
):
    try:
        employees = search_employee_service(db, search)
        return employees

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    except Exception:
        raise HTTPException(status_code=500, detail="Internal Server Error")