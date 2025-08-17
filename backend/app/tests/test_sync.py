from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_sync_transactions():
    # Create student
    card_id = "CARD-SYNC-1"
    client.post("/students/", json={"name": "Carol", "card_id": card_id})
    payload = {
        "transactions": [
            {
                "card_id": card_id,
                "vendor_id": 1,
                "amount": 100,
                "description": "Snack",
                "offline_id": "OFF-1",
                "created_at": "2024-01-01T00:00:00Z",
            }
        ]
    }
    r = client.post("/sync/transactions", json=payload)
    assert r.status_code == 200
    items = r.json()
    assert items[0]["offline_id"] == "OFF-1"
