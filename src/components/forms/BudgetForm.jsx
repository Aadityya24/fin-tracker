import React, { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { TRANSACTION_CATEGORIES } from '../../constants/theme';
import { IoCalculatorOutline } from 'react-icons/io5';

const BudgetForm = ({
  initialData = null,
  existingBudgets = [],
  onSubmit,
  onCancel,
}) => {
  const [category, setCategory] = useState('');
  const [limit, setLimit] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setCategory(initialData.category || '');
      setLimit(initialData.limit_amount || '');
    } else {
      setCategory('');
      setLimit('');
    }
  }, [initialData]);

  // Load category select dropdown options
  const categoryOptions = TRANSACTION_CATEGORIES.EXPENSE.map(cat => ({
    value: cat.value,
    label: cat.label
  }));

  const validate = () => {
    const tempErrors = {};
    if (!category) {
      tempErrors.category = 'Please select a category.';
    } else if (!initialData) {
      // Check if a budget for this category is already configured
      const alreadyExists = existingBudgets.some(
        (b) => b.category.toLowerCase() === category.toLowerCase()
      );
      if (alreadyExists) {
        tempErrors.category = 'A budget for this category is already configured.';
      }
    }

    const limitNum = Number(limit);
    if (!limit) {
      tempErrors.limit = 'Budget limit is required.';
    } else if (isNaN(limitNum) || limitNum <= 0) {
      tempErrors.limit = 'Budget limit must be a positive number.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      category,
      limit_amount: Number(limit)
    });
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {/* Category selector */}
      <Select
        label="Budget Category"
        id="category"
        required
        options={categoryOptions}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Select expense category"
        error={errors.category}
        disabled={initialData !== null} // Lock category if editing
      />

      {/* Limit Input */}
      <Input
        label="Monthly Limit ($)"
        id="limit"
        type="number"
        step="1"
        placeholder="e.g. 500"
        required
        icon={<IoCalculatorOutline className="w-5 h-5" />}
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
        error={errors.limit}
      />

      {/* Action CTA */}
      <div className="flex justify-end gap-3 pt-4 border-t border-secondary-100">
        <Button onClick={onCancel} variant="outline">
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Update Budget' : 'Configure Budget'}
        </Button>
      </div>
    </form>
  );
};

export default BudgetForm;
