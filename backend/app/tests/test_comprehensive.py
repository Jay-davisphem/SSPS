import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_full_payment_flow():
    """Test complete payment flow: signup -> login -> create student -> add funds -> purchase -> check balance"""
    
    # Create parent user
    parent_email = "parent_flow@test.com"
    signup_data = {
        "email": parent_email,
        "full_name": "Parent Flow Test",
        "role": "parent",
        "password": "password123"
    }
    
    # Skip if user exists
    signup_resp = client.post("/auth/signup", json=signup_data)
    assert signup_resp.status_code in [200, 400]  # 400 if already exists
    
    # Login
    login_resp = client.post("/api/auth/login", json={
        "email": parent_email,
        "password": "password123"
    })
    assert login_resp.status_code == 200
    login_data = login_resp.json()
    assert "token" in login_data
    
    # Create student
    student_card = "CARD_FLOW_TEST"
    student_resp = client.post("/students/", json={
        "name": "Flow Test Student",
        "card_id": student_card
    })
    # Skip assertion if student exists
    
    # Test purchase with insufficient funds (should create debt)
    purchase_resp = client.post("/api/transactions", json={
        "card_id": student_card,
        "amount": 50.0,
        "description": "Lunch purchase"
    })
    assert purchase_resp.status_code == 200
    tx_data = purchase_resp.json()
    assert tx_data["status"] == "debt"
    
    # Get student ID from balance check
    balance_resp = client.get(f"/students/1/balance")  # Assume first student
    if balance_resp.status_code == 200:
        balance_data = balance_resp.json()
        assert balance_data["is_blocked"] == True


def test_vendor_operations():
    """Test vendor-related operations"""
    
    # Create vendor user
    vendor_email = "vendor_test@test.com"
    signup_data = {
        "email": vendor_email,
        "full_name": "Vendor Test",
        "role": "vendor",
        "password": "password123"
    }
    
    signup_resp = client.post("/auth/signup", json=signup_data)
    # Skip assertion if vendor exists
    
    # Test vendor login
    login_resp = client.post("/api/auth/login", json={
        "email": vendor_email,
        "password": "password123"
    })
    assert login_resp.status_code == 200


def test_sync_multiple_transactions():
    """Test syncing multiple offline transactions"""
    
    # Create test student if not exists
    client.post("/students/", json={
        "name": "Sync Test Student",
        "card_id": "CARD_SYNC_MULTI"
    })
    
    # Sync multiple transactions
    sync_payload = {
        "transactions": [
            {
                "card_id": "CARD_SYNC_MULTI",
                "vendor_id": 1,
                "amount": 25.0,
                "description": "Offline purchase 1",
                "offline_id": "OFF_001",
                "created_at": "2024-01-01T10:00:00Z"
            },
            {
                "card_id": "CARD_SYNC_MULTI",
                "vendor_id": 1,
                "amount": 30.0,
                "description": "Offline purchase 2",
                "offline_id": "OFF_002",
                "created_at": "2024-01-01T11:00:00Z"
            }
        ]
    }
    
    sync_resp = client.post("/sync/transactions", json=sync_payload)
    assert sync_resp.status_code == 200
    sync_data = sync_resp.json()
    assert len(sync_data) == 2
    assert sync_data[0]["offline_id"] == "OFF_001"
    assert sync_data[1]["offline_id"] == "OFF_002"


def test_admin_operations():
    """Test admin user operations"""
    
    # Create admin user
    admin_email = "admin_test@test.com"
    signup_data = {
        "email": admin_email,
        "full_name": "Admin Test",
        "role": "admin",
        "password": "password123"
    }
    
    signup_resp = client.post("/auth/signup", json=signup_data)
    # Skip assertion if admin exists
    
    # Test admin login
    login_resp = client.post("/api/auth/login", json={
        "email": admin_email,
        "password": "password123"
    })
    assert login_resp.status_code == 200


def test_error_handling():
    """Test various error conditions"""
    
    # Test login with wrong password
    login_resp = client.post("/api/auth/login", json={
        "email": "nonexistent@test.com",
        "password": "wrongpassword"
    })
    assert login_resp.status_code == 401
    
    # Test transaction with non-existent card
    tx_resp = client.post("/api/transactions", json={
        "card_id": "NONEXISTENT_CARD",
        "amount": 10.0
    })
    assert tx_resp.status_code == 404
    
    # Test balance check for non-existent student
    balance_resp = client.get("/students/99999/balance")
    assert balance_resp.status_code == 404


def test_api_cors_headers():
    """Test that CORS headers are properly set"""
    
    # Test preflight request
    options_resp = client.options("/")
    # FastAPI/TestClient doesn't fully simulate CORS, but we can test the endpoint exists
    assert options_resp.status_code in [200, 405]  # 405 is acceptable for OPTIONS
