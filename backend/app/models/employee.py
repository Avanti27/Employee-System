from sqlalchemy import Column, Integer, String, Date
from app.database import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    email = Column(String(150), nullable=False, unique=True)
    department = Column(String(100), index=True)
    designation = Column(String(100))
    date_of_joining = Column(Date)