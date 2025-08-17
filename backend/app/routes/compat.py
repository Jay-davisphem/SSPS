from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Student, Vendor
from ..schemas import TransactionOut, LoginRequest, LoginResponse, FrontendUser, RefreshResponse
from ..services.payment_service import process_purchase
from .auth import authenticate_user
from ..utils.security import create_access_token

router = APIRouter(tags=["compat"])  # no prefix so we can mount at /api

@router.post("/transactions", response_model=TransactionOut)
async def create_transaction(body: dict, db: Session = Depends(get_db)):
    # Accept a loose payload from offline client: card_id, amount, description?, vendor_id?, offline_id?
    card_id = body.get("card_id")
    amount = body.get("amount")
    if not card_id or amount is None:
        raise HTTPException(status_code=400, detail="card_id and amount are required")
    student = db.query(Student).filter(Student.card_id == card_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    vendor = None
    vendor_id = body.get("vendor_id")
    if vendor_id:
        vendor = db.query(Vendor).get(vendor_id)
    tx = process_purchase(
        db,
        student=student,
        vendor=vendor,
        amount=float(amount),
        description=body.get("description"),
        offline_id=body.get("offline_id"),
        pending_sync=bool(body.get("offline_id")),
    )
    return tx

@router.post("/auth/login", response_model=LoginResponse)
async def compat_login(body: LoginRequest, db: Session = Depends(get_db)):
    user = authenticate_user(db, body.email, body.password)
    if not user:
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    token = create_access_token({"sub": str(user.id), "role": user.role.value})
    fe_user = FrontendUser(id=str(user.id), email=user.email, name=user.full_name, role=user.role.value)
    return LoginResponse(user=fe_user, token=token)

@router.post("/auth/refresh", response_model=RefreshResponse)
async def compat_refresh(authorization: str | None = Header(default=None)):
    # Simply mint a new token for demo; in real world, validate/rotate
    token = (authorization or "").replace("Bearer ", "").strip()
    new_token = create_access_token({"sub": "0", "role": "parent"})
    return RefreshResponse(token=new_token)
