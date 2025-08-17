# SSPS Backend

FastAPI backend for Student Smart Payment System.

## Quickstart

1. Create .env

```
DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:5432/ssps
SECRET_KEY=change_me
PAYSTACK_SECRET_KEY=sk_test_xxx
PAYSTACK_PUBLIC_KEY=pk_test_xxx
CORS_ORIGINS=["http://localhost:3000"]
```

2. Install deps and run

```
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Features
- JWT auth for parent/vendor/admin
- Student registration, balance and blocking
- Vendor purchases with offline sync
- Paystack top-up flow (initialize + verify)
- Notifications on debt
- Basic tests
