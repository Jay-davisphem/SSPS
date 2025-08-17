from typing import List
from datetime import datetime
from sqlalchemy.orm import Session
from ..models import Student, Vendor, Transaction, TransactionStatus
from .payment_service import process_purchase


def sync_transactions(db: Session, items: List[dict]) -> list[dict]:
    results: list[dict] = []
    for item in items:
        student = db.query(Student).filter_by(card_id=item["card_id"]).first()
        vendor = db.query(Vendor).get(item["vendor_id"]) if item.get("vendor_id") else None
        if not student:
            results.append({
                "offline_id": item.get("offline_id"),
                "status": TransactionStatus.declined,
                "message": "Student not found",
                "student_blocked": False,
            })
            continue
        tx = process_purchase(
            db,
            student=student,
            vendor=vendor,
            amount=item["amount"],
            description=item.get("description"),
            offline_id=item.get("offline_id"),
            pending_sync=False,
        )
        results.append({
            "offline_id": item.get("offline_id"),
            "status": tx.status,
            "message": "approved" if tx.status == TransactionStatus.approved else "debt",
            "student_blocked": student.is_blocked,
        })
    return results
