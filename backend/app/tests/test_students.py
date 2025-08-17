from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_create_student_and_balance():
    # create student
    r = client.post("/students/", json={"name": "Alice", "card_id": "CARD123"})
    assert r.status_code in (200, 201)
    student = r.json()
    sid = student["id"]

    # get balance
    r2 = client.get(f"/students/{sid}/balance")
    assert r2.status_code == 200
    bal = r2.json()
    assert bal["balance"] == 0
    assert bal["is_blocked"] is False
