import React, { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { IoFlagOutline, IoCalculatorOutline, IoCalendarOutline } from 'react-icons/io5';

const GoalForm = ({
  initialData = null,
  onSubmit,
  onCancel,
}) => {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [savedAmount, setSavedAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setTargetAmount(initialData.target_amount || '');
      setSavedAmount(initialData.saved_amount || '0');
      setDeadline(initialData.deadline || '');
    } else {
      setName('');
      setTargetAmount('');
      setSavedAmount('0');
      setDeadline(new Date(new Date().setMonth(new Date().getMonth() + 6)).toISOString().split('T')[0]); // Default 6 months in future
    }
  }, [initialData]);

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Goal name is required.';
    }

    const targetNum = Number(targetAmount);
    if (!targetAmount) {
      tempErrors.targetAmount = 'Target amount is required.';
    } else if (isNaN(targetNum) || targetNum <= 0) {
      tempErrors.targetAmount = 'Target must be a positive number.';
    }

    const savedNum = Number(savedAmount);
    if (isNaN(savedNum) || savedNum < 0) {
      tempErrors.savedAmount = 'Saved amount must be 0 or positive.';
    } else if (targetNum && savedNum > targetNum) {
      tempErrors.savedAmount = 'Saved amount cannot exceed target amount.';
    }

    if (!deadline) {
      tempErrors.deadline = 'Target deadline date is required.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name,
      target_amount: Number(targetAmount),
      saved_amount: Number(savedAmount || 0),
      deadline
    });
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {/* Goal Name Input */}
      <Input
        label="Goal Name"
        id="name"
        type="text"
        placeholder="e.g. Purchase Macbook Pro, Holiday Trip"
        required
        icon={<IoFlagOutline className="w-5 h-5" />}
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Target Amount */}
        <Input
          label="Target Amount ($)"
          id="targetAmount"
          type="number"
          placeholder="e.g. 2000"
          required
          icon={<IoCalculatorOutline className="w-5 h-5" />}
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
          error={errors.targetAmount}
        />

        {/* Initially Saved (Disabled/hidden if editing to prevent corruption; configure contribution instead) */}
        <Input
          label="Initially Saved ($)"
          id="savedAmount"
          type="number"
          placeholder="0"
          icon={<IoCalculatorOutline className="w-5 h-5" />}
          value={savedAmount}
          onChange={(e) => setSavedAmount(e.target.value)}
          error={errors.savedAmount}
          disabled={initialData !== null}
        />
      </div>

      {/* Deadline */}
      <Input
        label="Target Deadline"
        id="deadline"
        type="date"
        required
        icon={<IoCalendarOutline className="w-5 h-5" />}
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        error={errors.deadline}
      />

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-secondary-100">
        <Button onClick={onCancel} variant="outline">
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Update Goal' : 'Create Goal'}
        </Button>
      </div>
    </form>
  );
};

export default GoalForm;
