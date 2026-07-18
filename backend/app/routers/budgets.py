from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models.budget import Budget
from app.models.transaction import Transaction
from app.models.user import User
from app.schemas.budget import BudgetCreate, BudgetUpdate, BudgetResponse
from app.auth.jwt_handler import get_current_user

router = APIRouter(prefix="/api/budgets", tags=["budgets"])

@router.get("", response_model=List[BudgetResponse])
def get_budgets(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    budgets = db.query(Budget).filter(Budget.user_id == current_user.id).all()
    result = []
    for budget in budgets:
        spent = db.query(func.sum(Transaction.amount)).filter(
            Transaction.user_id == current_user.id,
            Transaction.type == "EXPENSE",
            Transaction.category == budget.category
        ).scalar() or 0.0
        
        result.append({
            "id": budget.id,
            "category": budget.category,
            "limit_amount": budget.limit_amount,
            "spent": spent,
            "created_at": budget.created_at
        })
    return result

@router.post("", response_model=BudgetResponse, status_code=status.HTTP_201_CREATED)
def create_budget(budget: BudgetCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    existing_budget = db.query(Budget).filter(Budget.user_id == current_user.id, Budget.category == budget.category).first()
    if existing_budget:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Budget for this category already exists")
    
    new_budget = Budget(**budget.model_dump(), user_id=current_user.id)
    db.add(new_budget)
    db.commit()
    db.refresh(new_budget)
    
    return {
        "id": new_budget.id,
        "category": new_budget.category,
        "limit_amount": new_budget.limit_amount,
        "spent": 0.0,
        "created_at": new_budget.created_at
    }

@router.put("/{id}", response_model=BudgetResponse)
def update_budget(id: int, budget: BudgetUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_budget = db.query(Budget).filter(Budget.id == id, Budget.user_id == current_user.id).first()
    if not db_budget:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Budget not found")
    
    db_budget.limit_amount = budget.limit_amount
    db.commit()
    db.refresh(db_budget)
    
    spent = db.query(func.sum(Transaction.amount)).filter(
        Transaction.user_id == current_user.id,
        Transaction.type == "EXPENSE",
        Transaction.category == db_budget.category
    ).scalar() or 0.0
    
    return {
        "id": db_budget.id,
        "category": db_budget.category,
        "limit_amount": db_budget.limit_amount,
        "spent": spent,
        "created_at": db_budget.created_at
    }

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_budget(id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_budget = db.query(Budget).filter(Budget.id == id, Budget.user_id == current_user.id).first()
    if not db_budget:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Budget not found")
    
    db.delete(db_budget)
    db.commit()
    return None
