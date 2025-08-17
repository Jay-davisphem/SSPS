from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, Role, Parent, Vendor
from ..schemas import Token, UserCreate, UserOut, LoginRequest, LoginResponse, RefreshResponse, FrontendUser
from ..utils.security import create_access_token, verify_password, get_password_hash, decode_token

router = APIRouter(prefix="/auth", tags=["auth"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def authenticate_user(db: Session, email: str, password: str) -> User | None:
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return None
    if not verify_password(password, user.hashed_password):
        return None
    return user


@router.post("/login", response_model=LoginResponse)
async def login(body: LoginRequest, db: Session = Depends(get_db)):
    user = authenticate_user(db, body.email, body.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")
    token = create_access_token({"sub": str(user.id), "role": user.role.value})
    fe_user = FrontendUser(id=str(user.id), email=user.email, name=user.full_name, role=user.role.value)
    return LoginResponse(user=fe_user, token=token)


@router.post("/signup", response_model=UserOut)
async def signup(data: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(email=data.email, full_name=data.full_name, role=data.role, hashed_password=get_password_hash(data.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    # auto create linked role entities
    if user.role == Role.parent:
        db.add(Parent(user_id=user.id))
    elif user.role == Role.vendor:
        db.add(Vendor(user_id=user.id, store_name=f"Vendor {user.full_name}"))
    db.commit()
    db.refresh(user)
    return user


@router.post("/refresh", response_model=RefreshResponse)
async def refresh(token: str | None = None):
    # In real app, verify token and issue new one; here, just echo a new token
    payload = decode_token(token) if token else None
    new_token = create_access_token(payload or {"sub": "0", "role": "parent"})
    return RefreshResponse(token=new_token)
