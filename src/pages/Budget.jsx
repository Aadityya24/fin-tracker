import React, { useState } from 'react';
import { formatCurrency } from '../utils/formatters';
import { 
  IoAddOutline, 
  IoCalculatorOutline, 
  IoAlertCircleOutline,
  IoTrashOutline,
  IoCreateOutline
} from 'react-icons/io5';
import useFinance from '../hooks/useFinance';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import Alert from '../components/ui/Alert';
import BudgetForm from '../components/forms/BudgetForm';

const Budget = () => {
  const { 
    budgets, 
    transactions, 
    addBudget, 
    updateBudget, 
    deleteBudget 
  } = useFinance();

  // Modal open states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);



  // Compile calculations
  const totalBudgetLimit = budgets.reduce((sum, b) => sum + Number(b.limit_amount), 0);
  
  const totalExpenseSum = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Check budget breaches
  const breachedBudgets = budgets.map(b => {
    const spent = transactions
      .filter(t => t.type === 'EXPENSE' && t.category.toLowerCase() === b.category.toLowerCase())
      .reduce((sum, t) => sum + Number(t.amount), 0);
    return { ...b, spent };
  }).filter(b => b.spent > b.limit_amount);

  const handleAddSubmit = (data) => {
    addBudget(data);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (data) => {
    if (editingBudget) {
      updateBudget(editingBudget.id, data);
      setEditingBudget(null);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this budget category allocation?')) {
      deleteBudget(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Title section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-secondary-900 tracking-tight">Budget Allowances</h2>
          <p className="text-xs text-secondary-500 mt-1">Set spending boundaries by expense category and monitor thresholds</p>
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          variant="primary"
          size="sm"
          icon={<IoAddOutline className="w-5 h-5" />}
        >
          Configure Budget
        </Button>
      </div>

      {/* Warning alerts list for breached budgets */}
      {breachedBudgets.length > 0 && (
        <div className="space-y-2.5">
          {breachedBudgets.map(b => (
            <Alert
              key={b.id}
              variant="danger"
              title="Budget Threshold Exceeded!"
              message={`You have spent ${formatCurrency(b.spent)} on "${b.category}", which exceeds your allocated budget of ${formatCurrency(b.limit_amount)}.`}
            />
          ))}
        </div>
      )}

      {/* Summary figures */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-l-4 border-l-primary flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-wider block">Allocated Budget Limit</span>
            <h3 className="text-3xl font-extrabold text-secondary-900 tracking-tight">{formatCurrency(totalBudgetLimit)}</h3>
            <span className="text-[10px] text-secondary-400 font-semibold">{budgets.length} categories configured</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-primary-50 text-primary">
            <IoCalculatorOutline className="w-7 h-7" />
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-danger flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-wider block">Total Expenses Spent</span>
            <h3 className="text-3xl font-extrabold text-secondary-900 tracking-tight">{formatCurrency(totalExpenseSum)}</h3>
            <span className="text-[10px] text-secondary-400 font-semibold">
              {totalBudgetLimit > 0 ? `${Math.round((totalExpenseSum / totalBudgetLimit) * 100)}% of total allowance` : 'No limits configured'}
            </span>
          </div>
          <div className="p-3.5 rounded-2xl bg-danger-50 text-danger">
            <IoAlertCircleOutline className="w-7 h-7" />
          </div>
        </Card>
      </div>

      {/* Grid listing category progress blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map(b => {
          const categoryExpense = transactions
            .filter(t => t.type === 'EXPENSE' && t.category.toLowerCase() === b.category.toLowerCase())
            .reduce((sum, t) => sum + Number(t.amount), 0);
          
          const percent = Math.min(Math.round((categoryExpense / b.limit_amount) * 100), 100);
          const isBreached = categoryExpense > b.limit_amount;
          const isWarning = categoryExpense > 0.8 * b.limit_amount;

          return (
            <Card key={b.id} className="p-6 flex flex-col justify-between h-48 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-base font-bold text-secondary-900">{b.category}</h4>
                  <p className="text-xs text-secondary-400 mt-0.5">Allowance cap: {formatCurrency(b.limit_amount)}/mo</p>
                </div>
                
                {/* Operations tools */}
                <div className="flex gap-1">
                  <button
                    onClick={() => setEditingBudget(b)}
                    className="p-1 hover:bg-secondary-100 text-secondary-600 rounded transition-colors cursor-pointer"
                    title="Edit Cap"
                  >
                    <IoCreateOutline className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="p-1 hover:bg-danger-50 text-danger/80 rounded transition-colors cursor-pointer"
                    title="Delete Budget"
                  >
                    <IoTrashOutline className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              {/* Progress details */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-secondary-800">
                  <span>Spent: {formatCurrency(categoryExpense)}</span>
                  <span className={isBreached ? 'text-danger font-extrabold' : isWarning ? 'text-warning font-extrabold' : 'text-success font-extrabold'}>
                    {percent}%
                  </span>
                </div>

                {/* Progress bar visualizer */}
                <div className="h-3 bg-secondary-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      isBreached ? 'bg-danger' : isWarning ? 'bg-warning' : 'bg-success'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>

                {/* Status indicator note */}
                <p className="text-[10px] text-secondary-400 font-semibold">
                  {isBreached 
                    ? `Over budget limit by ${formatCurrency(categoryExpense - b.limit_amount)}` 
                    : `${formatCurrency(b.limit_amount - categoryExpense)} remaining allowance`}
                </p>
              </div>
            </Card>
          );
        })}

        {budgets.length === 0 && (
          <div className="col-span-full text-center text-xs text-secondary-400 py-12">
            No active budget limits configured. Click "Configure Budget" above to get started.
          </div>
        )}
      </div>

      {/* Modal: Add Budget */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Configure Budget Cap Limit"
      >
        <BudgetForm
          existingBudgets={budgets}
          onSubmit={handleAddSubmit}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Modal: Edit Budget */}
      <Modal
        isOpen={editingBudget !== null}
        onClose={() => setEditingBudget(null)}
        title={`Modify Budget Limit - ${editingBudget?.category}`}
      >
        <BudgetForm
          initialData={editingBudget}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditingBudget(null)}
        />
      </Modal>

    </div>
  );
};

export default Budget;
