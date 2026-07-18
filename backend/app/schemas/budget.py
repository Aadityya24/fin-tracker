from pydantic import BaseModel
from datetime import datetime

class BudgetCreate(BaseModel):
    category: str
    limit_amount: float

class BudgetUpdate(BaseModel):
    limit_amount: float

class BudgetResponse(BaseModel):
    id: int
    category: str
    limit_amount: float
    spent: float
    created_at: datetime

    class Config:
        from_attributes = True
