from typing import List
from datetime import date
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.savings_goal import SavingsGoal
from app.models.transaction import Transaction
from app.models.user import User
from app.schemas.savings_goal import GoalCreate, GoalUpdate, GoalResponse, ContributeRequest
from app.auth.jwt_handler import get_current_user

router = APIRouter(prefix="/api/savings-goals", tags=["savings-goals"])

@router.get("", response_model=List[GoalResponse])
def get_goals(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(SavingsGoal).filter(SavingsGoal.user_id == current_user.id).all()

@router.post("", response_model=GoalResponse, status_code=status.HTTP_201_CREATED)
def create_goal(goal: GoalCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    new_goal = SavingsGoal(**goal.model_dump(), user_id=current_user.id)
    db.add(new_goal)
    db.commit()
    db.refresh(new_goal)
    return new_goal

@router.put("/{id}", response_model=GoalResponse)
def update_goal(id: int, goal: GoalUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_goal = db.query(SavingsGoal).filter(SavingsGoal.id == id, SavingsGoal.user_id == current_user.id).first()
    if not db_goal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Savings goal not found")
    
    update_data = goal.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_goal, key, value)
    
    db.commit()
    db.refresh(db_goal)
    return db_goal

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_goal(id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_goal = db.query(SavingsGoal).filter(SavingsGoal.id == id, SavingsGoal.user_id == current_user.id).first()
    if not db_goal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Savings goal not found")
    
    db.delete(db_goal)
    db.commit()
    return None

@router.post("/{id}/contribute", response_model=GoalResponse)
def contribute_to_goal(id: int, contribution: ContributeRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_goal = db.query(SavingsGoal).filter(SavingsGoal.id == id, SavingsGoal.user_id == current_user.id).first()
    if not db_goal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Savings goal not found")
    
    amount_to_add = contribution.amount
    # Optional cap at target_amount could be implemented, but often users might save slightly more. 
    # System prompt: cap at target_amount
    remaining = db_goal.target_amount - db_goal.saved_amount
    if amount_to_add > remaining:
        amount_to_add = remaining
        
    db_goal.saved_amount += amount_to_add
    
    tx = Transaction(
        user_id=current_user.id,
        type="EXPENSE",
        category="Investment",
        amount=amount_to_add,
        date=date.today(),
        description=f"Savings contribution to {db_goal.name}",
        priority="Good Investment"
    )
    db.add(tx)
    db.commit()
    db.refresh(db_goal)
    
    return db_goal
