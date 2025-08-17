from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_login_and_create_student_flow():
    # create a parent user
    r = client.post("/auth/signup", json={
        "email": "parent@example.com",
        "full_name": "Parent User",
        "role": "parent",
        "password": "secret123"
    })
    assert r.status_code == 200

    # login
    r = client.post("/auth/login", json={"email": "parent@example.com", "password": "secret123"})
    assert r.status_code == 200
    data = r.json()
    assert data["token"]

    # create a student
    r = client.post("/students/", json={"name": "Alice", "card_id": "CARD-E2E-1"})
    assert r.status_code in (200, 201)
