from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas import SyncRequest, SyncResponseItem
from ..services.sync_service import sync_transactions

router = APIRouter(prefix="/sync", tags=["sync"])


@router.post("/transactions", response_model=list[SyncResponseItem])
async def sync_offline_transactions(payload: SyncRequest, db: Session = Depends(get_db)):
    items = [
        {
            "card_id": it.card_id,
            "vendor_id": it.vendor_id,
            "amount": it.amount,
            "description": it.description,
            "offline_id": it.offline_id,
            "created_at": it.created_at,
        }
        for it in payload.transactions
    ]
    results = sync_transactions(db, items)
    return results
