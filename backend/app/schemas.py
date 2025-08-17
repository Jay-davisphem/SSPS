from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from .models import Role, TransactionStatus, NotificationType

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    user_id: int
    role: Role

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: Role

class UserCreate(UserBase):
    password: str = Field(min_length=6)

class UserOut(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class FrontendUser(BaseModel):
    id: str
    email: EmailStr
    name: str
    role: str
    avatar: Optional[str] = None

class LoginResponse(BaseModel):
    user: FrontendUser
    token: str

class RefreshResponse(BaseModel):
    token: str

class ParentOut(BaseModel):
    id: int
    user: UserOut

    class Config:
        from_attributes = True

class VendorOut(BaseModel):
    id: int
    user: UserOut
    store_name: str

    class Config:
        from_attributes = True

class StudentBase(BaseModel):
    name: str
    card_id: str

class StudentCreate(StudentBase):
    parent_id: Optional[int] = None

class StudentUpdate(BaseModel):
    name: Optional[str] = None
    parent_id: Optional[int] = None
    is_blocked: Optional[bool] = None

class StudentOut(StudentBase):
    id: int
    balance: float
    is_blocked: bool

    class Config:
        from_attributes = True

class BalanceOut(BaseModel):
    student_id: int
    balance: float
    is_blocked: bool

class PurchaseRequest(BaseModel):
    card_id: str
    amount: float
    description: Optional[str] = None
    offline_id: Optional[str] = None

class TransactionOut(BaseModel):
    id: int
    student_id: Optional[int]
    vendor_id: Optional[int]
    amount: float
    status: TransactionStatus
    offline_id: Optional[str]
    pending_sync: bool
    created_at: datetime
    synced_at: Optional[datetime]
    description: Optional[str]

    class Config:
        from_attributes = True

class TopUpRequest(BaseModel):
    student_id: int
    amount: float
    reference: Optional[str] = None

class SyncTransactionIn(BaseModel):
    card_id: str
    vendor_id: int
    amount: float
    description: Optional[str] = None
    offline_id: str
    created_at: datetime

class SyncRequest(BaseModel):
    transactions: List[SyncTransactionIn]

class SyncResponseItem(BaseModel):
    offline_id: str
    status: TransactionStatus
    message: str
    student_blocked: bool

class NotificationOut(BaseModel):
    id: int
    type: NotificationType
    message: str
    student_id: Optional[int]
    created_at: datetime
    read: bool

    class Config:
        from_attributes = True
