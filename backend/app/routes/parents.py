from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Parent, Student
from ..schemas import NotificationOut

router = APIRouter(prefix="/parents", tags=["parents"])


@router.get("/{parent_id}")
async def get_parent(parent_id: int, db: Session = Depends(get_db)):
    parent = db.query(Parent).get(parent_id)
    if not parent:
        raise HTTPException(status_code=404, detail="Parent not found")
    return parent


@router.post("/{parent_id}/topup")
async def parent_topup(parent_id: int):
    return {"detail": "Use /payments/topup and /payments/topup/verify/{reference}"}


@router.get("/{parent_id}/students")
async def parent_students(parent_id: int, db: Session = Depends(get_db)):
    parent = db.query(Parent).get(parent_id)
    if not parent:
        raise HTTPException(status_code=404, detail="Parent not found")
    return [
        {"id": s.id, "name": s.name, "balance": float(s.balance), "is_blocked": s.is_blocked}
        for s in parent.students
    ]
