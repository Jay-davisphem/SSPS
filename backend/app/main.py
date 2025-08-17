from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import Base, engine
from .routes import auth, students, payments, vendors, parents, sync, compat

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Main API
app.include_router(auth.router)
app.include_router(students.router)
app.include_router(payments.router)
app.include_router(vendors.router)
app.include_router(parents.router)
app.include_router(sync.router)

# Compatibility routes for frontend's /api/* mock endpoints
app.include_router(compat.router, prefix="/api")

@app.get("/")
async def root():
    return {"message": "SSPS Backend API"}
