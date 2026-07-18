import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { transactionService } from '../services/transactionService';
import { budgetService } from '../services/budgetService';
import { savingsService } from '../services/savingsService';
import api from '../services/api';
import { AuthContext } from './AuthContext';

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const { user, token } = useContext(AuthContext);

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [savingsGoals, setSavingsGoals] = useState([]);
  const [dashboardSummary, setDashboardSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    try {
      const data = await transactionService.getAll();
      setTransactions(data);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
    }
  }, []);

  const fetchBudgets = useCallback(async () => {
    try {
      const data = await budgetService.getAll();
      setBudgets(data);
    } catch (error) {
      console.error("Failed to fetch budgets:", error);
    }
  }, []);

  const fetchSavings = useCallback(async () => {
    try {
      const data = await savingsService.getAll();
      setSavingsGoals(data);
    } catch (error) {
      console.error("Failed to fetch savings:", error);
    }
  }, []);

  const fetchDashboardSummary = useCallback(async () => {
    try {
      const response = await api.get('/dashboard/summary');
      setDashboardSummary(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch dashboard summary:", error);
      return null;
    }
  }, []);

  const loadAllData = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    await Promise.all([
      fetchTransactions(),
      fetchBudgets(),
      fetchSavings(),
      fetchDashboardSummary()
    ]);
    setLoading(false);
  }, [token, fetchTransactions, fetchBudgets, fetchSavings, fetchDashboardSummary]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // CALCULATIONS (in case some components still rely on context calculations instead of summary)
  const totalIncome = transactions
    .filter(t => t.type === 'INCOME')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const remainingBalance = totalIncome - totalExpenses;
  const totalSavings = savingsGoals.reduce((sum, g) => sum + Number(g.saved_amount || 0), 0);
  const netWorth = remainingBalance + totalSavings;

  // CRUD FOR TRANSACTIONS
  const addTransaction = async (tx) => {
    try {
      await transactionService.create(tx);
      await fetchTransactions();
      await fetchDashboardSummary();
    } catch (error) {
      console.error("Failed to add transaction:", error);
    }
  };

  const updateTransaction = async (id, updatedTx) => {
    try {
      await transactionService.update(id, updatedTx);
      await fetchTransactions();
      await fetchDashboardSummary();
    } catch (error) {
      console.error("Failed to update transaction:", error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await transactionService.delete(id);
      await fetchTransactions();
      await fetchDashboardSummary();
    } catch (error) {
      console.error("Failed to delete transaction:", error);
    }
  };

  // CRUD FOR BUDGETS
  const addBudget = async (budget) => {
    try {
      await budgetService.create(budget);
      await fetchBudgets();
    } catch (error) {
      console.error("Failed to add budget:", error);
    }
  };

  const updateBudget = async (id, updatedBudget) => {
    try {
      await budgetService.update(id, updatedBudget);
      await fetchBudgets();
    } catch (error) {
      console.error("Failed to update budget:", error);
    }
  };

  const deleteBudget = async (id) => {
    try {
      await budgetService.delete(id);
      await fetchBudgets();
    } catch (error) {
      console.error("Failed to delete budget:", error);
    }
  };

  // CRUD FOR SAVINGS GOALS
  const addSavingsGoal = async (goal) => {
    try {
      await savingsService.create(goal);
      await fetchSavings();
      await fetchDashboardSummary();
    } catch (error) {
      console.error("Failed to add savings goal:", error);
    }
  };

  const updateSavingsGoal = async (id, updatedGoal) => {
    try {
      await savingsService.update(id, updatedGoal);
      await fetchSavings();
      await fetchDashboardSummary();
    } catch (error) {
      console.error("Failed to update savings goal:", error);
    }
  };

  const deleteSavingsGoal = async (id) => {
    try {
      await savingsService.delete(id);
      await fetchSavings();
      await fetchDashboardSummary();
    } catch (error) {
      console.error("Failed to delete savings goal:", error);
    }
  };

  const addContributionToGoal = async (id, amountStr) => {
    const amount = Number(amountStr);
    if (isNaN(amount) || amount <= 0) return;

    try {
      await savingsService.contribute(id, amount);
      await fetchSavings();
      await fetchTransactions();
      await fetchDashboardSummary();
    } catch (error) {
      console.error("Failed to contribute to savings goal:", error);
    }
  };

  const value = {
    transactions,
    budgets,
    savingsGoals,
    dashboardSummary,
    totalIncome,
    totalExpenses,
    remainingBalance,
    totalSavings,
    netWorth,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addBudget,
    updateBudget,
    deleteBudget,
    addSavingsGoal,
    updateSavingsGoal,
    deleteSavingsGoal,
    addContributionToGoal,
    fetchTransactions,
    fetchBudgets,
    fetchSavings,
    fetchDashboardSummary,
    loading
  };

  return (
    <AppContext.Provider value={value}>
      {loading ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
        </div>
      ) : children}
    </AppContext.Provider>
  );
};
