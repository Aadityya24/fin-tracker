from pydantic import BaseModel
from datetime import date, datetime
from typing import Optional

class GoalCreate(BaseModel):
    name: str
    target_amount: float
    saved_amount: float = 0
    deadline: Optional[date] = None

class GoalUpdate(BaseModel):
    name: Optional[str] = None
    target_amount: Optional[float] = None
    saved_amount: Optional[float] = None
    deadline: Optional[date] = None

class GoalResponse(BaseModel):
    id: int
    name: str
    target_amount: float
    saved_amount: float
    deadline: Optional[date] = None
    created_at: datetime

    class Config:
        from_attributes = True

class ContributeRequest(BaseModel):
    amount: float
