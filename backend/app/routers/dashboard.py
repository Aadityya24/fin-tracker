from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models.transaction import Transaction
from app.models.budget import Budget
from app.models.savings_goal import SavingsGoal
from app.models.user import User
from app.auth.jwt_handler import get_current_user

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])

@router.get("/summary")
def get_dashboard_summary(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    total_income = db.query(func.sum(Transaction.amount)).filter(
        Transaction.user_id == current_user.id, Transaction.type == "INCOME"
    ).scalar() or 0.0
    
    total_expenses = db.query(func.sum(Transaction.amount)).filter(
        Transaction.user_id == current_user.id, Transaction.type == "EXPENSE"
    ).scalar() or 0.0
    
    remaining_balance = total_income - total_expenses
    
    total_savings = db.query(func.sum(SavingsGoal.saved_amount)).filter(
        SavingsGoal.user_id == current_user.id
    ).scalar() or 0.0
    
    # Net worth can be considered as remaining_balance + total_savings or simply total_income - total_expenses since savings are logged as expenses.
    # However, standard logic: Net worth = Total Assets (balance + savings) - Liabilities (not tracked here).
    # Since savings contributions are expenses, remaining_balance is cash in hand, total_savings is money in bank.
    net_worth = remaining_balance + total_savings
    
    recent_transactions = db.query(Transaction).filter(
        Transaction.user_id == current_user.id
    ).order_by(Transaction.date.desc(), Transaction.id.desc()).limit(5).all()
    
    budgets = db.query(Budget).filter(Budget.user_id == current_user.id).all()
    budget_summaries = []
    for b in budgets:
        spent = db.query(func.sum(Transaction.amount)).filter(
            Transaction.user_id == current_user.id,
            Transaction.type == "EXPENSE",
            Transaction.category == b.category
        ).scalar() or 0.0
        budget_summaries.append({
            "id": b.id,
            "category": b.category,
            "limit_amount": b.limit_amount,
            "spent": spent
        })
        
    return {
        "total_income": total_income,
        "total_expenses": total_expenses,
        "remaining_balance": remaining_balance,
        "total_savings": total_savings,
        "net_worth": net_worth,
        "recent_transactions": recent_transactions,
        "budget_summaries": budget_summaries
    }
