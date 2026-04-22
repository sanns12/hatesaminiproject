from fastapi import APIRouter
from app.database import students_collection
from app.schemas.student import Student

router = APIRouter()

@router.post("/students")
def create_student(student: Student):
    students_collection.insert_one(student.dict())
    return {"message": "Student added successfully"}
