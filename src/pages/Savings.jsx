import React, { useState } from 'react';
import { formatCurrency } from '../utils/formatters';
import { 
  IoAddOutline, 
  IoFlagOutline, 
  IoTrendingUpOutline, 
  IoCalendarOutline,
  IoTrashOutline,
  IoCreateOutline,
  IoHeartOutline
} from 'react-icons/io5';
import useFinance from '../hooks/useFinance';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import GoalForm from '../components/forms/GoalForm';

const Savings = () => {
  const { 
    savingsGoals, 
    addSavingsGoal, 
    updateSavingsGoal, 
    deleteSavingsGoal, 
    addContributionToGoal 
  } = useFinance();

  // Modal open states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [contributingGoal, setContributingGoal] = useState(null);
  
  // Local state for contribution input
  const [contributionAmount, setContributionAmount] = useState('');
  const [contributionError, setContributionError] = useState('');



  // Stats summaries
  const totalSavedSum = savingsGoals.reduce((sum, g) => sum + Number(g.saved_amount), 0);
  const totalGoalTargets = savingsGoals.reduce((sum, g) => sum + Number(g.target_amount), 0);
  const overallPercent = totalGoalTargets > 0 ? Math.round((totalSavedSum / totalGoalTargets) * 100) : 0;

  const handleAddSubmit = (data) => {
    addSavingsGoal(data);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (data) => {
    if (editingGoal) {
      updateSavingsGoal(editingGoal.id, data);
      setEditingGoal(null);
    }
  };

  const handleContributionSubmit = (e) => {
    e.preventDefault();
    setContributionError('');
    const num = Number(contributionAmount);
    
    if (!contributionAmount) {
      setContributionError('Please enter an amount.');
      return;
    }
    if (isNaN(num) || num <= 0) {
      setContributionError('Amount must be a positive number.');
      return;
    }

    const remaining = contributingGoal.target_amount - contributingGoal.saved_amount;
    if (num > remaining) {
      setContributionError(`Contribution exceeds remaining target. Max allowed is ${formatCurrency(remaining)}.`);
      return;
    }

    addContributionToGoal(contributingGoal.id, num);
    setContributingGoal(null);
    setContributionAmount('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this savings goal?')) {
      deleteSavingsGoal(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Title section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-secondary-900 tracking-tight">Savings Goals</h2>
          <p className="text-xs text-secondary-500 mt-1">Set milestones for big purchases and track your progress</p>
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          variant="warning"
          size="sm"
          icon={<IoAddOutline className="w-5 h-5" />}
        >
          Create Goal
        </Button>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-l-4 border-l-warning flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-wider block">Total Accumulated Savings</span>
            <h3 className="text-3xl font-extrabold text-secondary-900 tracking-tight">{formatCurrency(totalSavedSum)}</h3>
            <span className="text-[10px] text-secondary-400 font-semibold">{savingsGoals.length} active milestones tracking</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-warning-50 text-warning">
            <IoFlagOutline className="w-7 h-7" />
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-primary flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-wider block">Total Target Outlines</span>
            <h3 className="text-3xl font-extrabold text-secondary-900 tracking-tight">{formatCurrency(totalGoalTargets)}</h3>
            <span className="text-[10px] text-secondary-400 font-semibold">{overallPercent}% of combined targets achieved</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-primary-50 text-primary">
            <IoTrendingUpOutline className="w-7 h-7" />
          </div>
        </Card>
      </div>

      {/* Grid listing active goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savingsGoals.map(goal => {
          const percent = Math.min(Math.round((goal.saved_amount / goal.target_amount) * 100), 100);
          const remaining = goal.target_amount - goal.saved_amount;
          const isComplete = goal.saved_amount >= goal.target_amount;

          return (
            <Card key={goal.id} className="p-6 flex flex-col justify-between h-56 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-base font-bold text-secondary-900 flex items-center gap-1.5">
                    {goal.name}
                    {isComplete && <IoHeartOutline className="w-5 h-5 text-success fill-success" />}
                  </h4>
                  <p className="text-xs text-secondary-400 mt-1 flex items-center gap-1">
                    <IoCalendarOutline />
                    Deadline: {goal.deadline}
                  </p>
                </div>

                {/* Operations tools */}
                <div className="flex gap-1">
                  <button
                    onClick={() => setEditingGoal(goal)}
                    className="p-1 hover:bg-secondary-100 text-secondary-600 rounded transition-colors cursor-pointer"
                    title="Edit Goal"
                  >
                    <IoCreateOutline className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(goal.id)}
                    className="p-1 hover:bg-danger-50 text-danger/80 rounded transition-colors cursor-pointer"
                    title="Delete Goal"
                  >
                    <IoTrashOutline className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              {/* Progress meters details */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-secondary-800">
                  <span>Saved: {formatCurrency(goal.saved_amount)}</span>
                  <span>Goal: {formatCurrency(goal.target_amount)}</span>
                </div>

                {/* Progress bar visualizer */}
                <div className="h-3 bg-secondary-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      isComplete ? 'bg-success animate-pulse' : 'bg-warning'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] font-semibold text-secondary-400">
                  <span>{percent}% Completed</span>
                  <span>{isComplete ? 'Fully Funded!' : `${formatCurrency(remaining)} remaining`}</span>
                </div>
              </div>

              {/* Contribute quick trigger button */}
              {!isComplete && (
                <Button 
                  onClick={() => setContributingGoal(goal)} 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                >
                  Contribute Funds
                </Button>
              )}
            </Card>
          );
        })}

        {savingsGoals.length === 0 && (
          <div className="col-span-full text-center text-xs text-secondary-400 py-12">
            No savings goals established. Click "Create Goal" above to start saving.
          </div>
        )}
      </div>

      {/* Modal: Create Goal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Establish Savings Milestone Target"
      >
        <GoalForm
          onSubmit={handleAddSubmit}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Modal: Edit Goal */}
      <Modal
        isOpen={editingGoal !== null}
        onClose={() => setEditingGoal(null)}
        title={`Modify Goal Details - ${editingGoal?.name}`}
      >
        <GoalForm
          initialData={editingGoal}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditingGoal(null)}
        />
      </Modal>

      {/* Modal: Contribution overlay form */}
      <Modal
        isOpen={contributingGoal !== null}
        onClose={() => {
          setContributingGoal(null);
          setContributionError('');
          setContributionAmount('');
        }}
        title={`Contribute Savings to "${contributingGoal?.name}"`}
      >
        <form onSubmit={handleContributionSubmit} className="space-y-4">
          <Input
            label="Contribution Share (₹)"
            id="contributionAmount"
            type="number"
            placeholder="Enter deposit amount"
            required
            value={contributionAmount}
            onChange={(e) => setContributionAmount(e.target.value)}
            error={contributionError}
            helperText={`Remaining target allocation is ${formatCurrency(contributingGoal ? contributingGoal.target_amount - contributingGoal.saved_amount : 0)}`}
          />
          <div className="flex justify-end gap-3 pt-4 border-t border-secondary-100">
            <Button 
              onClick={() => {
                setContributingGoal(null);
                setContributionError('');
                setContributionAmount('');
              }} 
              variant="outline"
            >
              Cancel
            </Button>
            <Button type="submit" variant="warning">
              Deposit Funds
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default Savings;
