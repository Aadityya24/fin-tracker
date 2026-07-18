from pydantic import BaseModel
from datetime import date, datetime
from typing import Optional

class TransactionBase(BaseModel):
    type: str
    category: str
    amount: float
    date: date
    description: Optional[str] = None
    payment_method: Optional[str] = None
    upi_app: Optional[str] = None
    priority: Optional[str] = None

class TransactionCreate(TransactionBase):
    pass

class TransactionUpdate(BaseModel):
    type: Optional[str] = None
    category: Optional[str] = None
    amount: Optional[float] = None
    date: Optional[date] = None
    description: Optional[str] = None
    payment_method: Optional[str] = None
    upi_app: Optional[str] = None
    priority: Optional[str] = None

class TransactionResponse(TransactionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
