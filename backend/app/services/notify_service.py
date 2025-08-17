from sqlalchemy.orm import Session
from ..models import Notification, NotificationType, Student


def notify_debt(db: Session, *, student: Student, amount: float) -> Notification:
    message = f"Debt alert: {student.name} attempted a purchase of {amount:.2f} but has insufficient funds. Student is now blocked."
    note = Notification(
        parent_id=student.parent_id,
        student_id=student.id,
        type=NotificationType.debt_alert,
        message=message,
    )
    db.add(note)
    db.commit()
    db.refresh(note)
    return note
