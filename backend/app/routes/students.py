from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Student
from ..schemas import StudentCreate, StudentOut, StudentUpdate, BalanceOut

router = APIRouter(prefix="/students", tags=["students"])


@router.post("/", response_model=StudentOut)
async def create_student(data: StudentCreate, db: Session = Depends(get_db)):
    existing = db.query(Student).filter(Student.card_id == data.card_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Card already registered")
    student = Student(name=data.name, card_id=data.card_id, parent_id=data.parent_id)
    db.add(student)
    db.commit()
    db.refresh(student)
    return student


@router.get("/{student_id}", response_model=StudentOut)
async def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).get(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student


@router.get("/{student_id}/balance", response_model=BalanceOut)
async def get_balance(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).get(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return BalanceOut(student_id=student.id, balance=float(student.balance), is_blocked=student.is_blocked)


@router.patch("/{student_id}", response_model=StudentOut)
async def update_student(student_id: int, data: StudentUpdate, db: Session = Depends(get_db)):
    student = db.query(Student).get(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    if data.name is not None:
        student.name = data.name
    if data.parent_id is not None:
        student.parent_id = data.parent_id
    if data.is_blocked is not None:
        student.is_blocked = data.is_blocked
    db.add(student)
    db.commit()
    db.refresh(student)
    return student
