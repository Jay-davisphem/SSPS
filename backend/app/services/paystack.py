import os
import requests
from ..config import settings

PAYSTACK_SECRET_KEY = settings.paystack_secret_key or os.getenv("PAYSTACK_SECRET_KEY", "")
BASE_URL = settings.paystack_base_url


def headers():
    return {
        "Authorization": f"Bearer {PAYSTACK_SECRET_KEY}",
        "Content-Type": "application/json",
    }


def initialize_transaction(*, amount: float, email: str, reference: str | None = None, metadata: dict | None = None):
    payload = {
        "amount": int(amount * 100),
        "email": email,
        "reference": reference,
        "metadata": metadata or {},
    }
    r = requests.post(f"{BASE_URL}/transaction/initialize", json=payload, headers=headers())
    return r.json()


def verify_transaction(reference: str):
    r = requests.get(f"{BASE_URL}/transaction/verify/{reference}", headers=headers())
    return r.json()
