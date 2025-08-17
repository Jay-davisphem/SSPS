from sqlalchemy.orm import Session
from datetime import datetime
from ..models import Student, Vendor, Transaction, TransactionStatus
from ..services.notify_service import notify_debt

LOW_BALANCE_THRESHOLD = 200.0


def process_purchase(db: Session, *, student: Student, vendor: Vendor | None, amount: float, description: str | None, offline_id: str | None = None, pending_sync: bool = False) -> Transaction:
    tx = Transaction(
        student_id=student.id,
        vendor_id=vendor.id if vendor else None,
        amount=amount,
        description=description,
        status=TransactionStatus.pending,
        offline_id=offline_id,
        pending_sync=pending_sync,
        created_at=datetime.utcnow(),
    )

    # Check balance
    if student.balance >= amount and not student.is_blocked:
        student.balance -= amount
        tx.status = TransactionStatus.approved
        tx.pending_sync = False
    else:
        tx.status = TransactionStatus.debt
        student.is_blocked = True
        # create notification for parent
        notify_debt(db, student=student, amount=amount)

    db.add(tx)
    db.add(student)
    db.commit()
    db.refresh(tx)
    return tx


def apply_topup(db: Session, *, student: Student, amount: float) -> None:
    student.balance += amount
    if student.is_blocked and student.balance > 0:
        # simple rule: any positive balance unblocks; in real world use debt ledger
        student.is_blocked = False
    db.add(student)
    db.commit()
