from pydantic_settings import BaseSettings
from pydantic import AnyUrl
from typing import Optional

class Settings(BaseSettings):
    app_name: str = "SSPS Backend"
    environment: str = "development"

    # Security
    secret_key: str = "supersecretkey"  # override in env
    access_token_expire_minutes: int = 60 * 24
    algorithm: str = "HS256"

    # Database
    database_url: str = "sqlite:///./ssps.db"

    # CORS
    cors_origins: list[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]

    # Paystack
    paystack_secret_key: Optional[str] = None
    paystack_public_key: Optional[str] = None
    paystack_base_url: str = "https://api.paystack.co"

    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
