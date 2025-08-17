from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Student, Vendor
from ..schemas import PurchaseRequest, TransactionOut, TopUpRequest
from ..services.payment_service import process_purchase, apply_topup
from ..services.paystack import initialize_transaction, verify_transaction

router = APIRouter(prefix="/payments", tags=["payments"])


@router.post("/purchase", response_model=TransactionOut)
async def purchase(data: PurchaseRequest, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.card_id == data.card_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    vendor = db.query(Vendor).first()  # In a real app, infer vendor from auth
    tx = process_purchase(db, student=student, vendor=vendor, amount=data.amount, description=data.description, offline_id=data.offline_id, pending_sync=bool(data.offline_id))
    return tx


@router.post("/topup")
async def topup(data: TopUpRequest, db: Session = Depends(get_db)):
    # Initialize a Paystack transaction (client completes payment)
    init = initialize_transaction(
        amount=data.amount,
        email=f"parent{data.student_id}@example.com",
        reference=data.reference,
        metadata={"student_id": data.student_id},
    )
    return init


@router.get("/topup/verify/{reference}")
async def verify_topup(reference: str, db: Session = Depends(get_db)):
    res = verify_transaction(reference)
    if res.get("status") and res.get("data", {}).get("status") == "success":
        metadata = res.get("data", {}).get("metadata", {})
        student_id = metadata.get("student_id")
        amount = res.get("data", {}).get("amount", 0) / 100.0
        if not student_id:
            raise HTTPException(status_code=400, detail="Missing student_id in metadata")
        student = db.query(Student).get(int(student_id))
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
        apply_topup(db, student=student, amount=amount)
        return {"status": "success", "student_id": student.id, "new_balance": float(student.balance)}
    raise HTTPException(status_code=400, detail="Verification failed")
