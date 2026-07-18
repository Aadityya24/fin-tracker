import React, { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { 
  TRANSACTION_CATEGORIES, 
  EXPENSE_PRIORITY, 
  PAYMENT_METHODS, 
  UPI_APPS 
} from '../../constants/theme';
import { IoDocumentTextOutline, IoLogoUsd, IoCalendarOutline } from 'react-icons/io5';

const TransactionForm = ({
  type = 'EXPENSE', // 'INCOME' | 'EXPENSE'
  initialData = null,
  onSubmit,
  onCancel,
}) => {
  // Local state fields
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [upiApp, setUpiApp] = useState('');
  const [priority, setPriority] = useState('');
  
  // Validation state
  const [errors, setErrors] = useState({});

  // Sync initialData if edit mode
  useEffect(() => {
    if (initialData) {
      setDescription(initialData.description || '');
      setAmount(initialData.amount || '');
      setCategory(initialData.category || '');
      setDate(initialData.date || '');
      setPaymentMethod(initialData.payment_method || '');
      setUpiApp(initialData.upi_app || '');
      setPriority(initialData.priority || '');
    } else {
      // Default initial states
      setDescription('');
      setAmount('');
      setCategory('');
      setDate(new Date().toISOString().split('T')[0]);
      setPaymentMethod('Cash');
      setUpiApp('');
      setPriority('Necessary');
    }
  }, [initialData, type]);

  // Load dropdown lists from constants
  const categoriesList = type === 'INCOME' ? TRANSACTION_CATEGORIES.INCOME : TRANSACTION_CATEGORIES.EXPENSE;
  const categoryOptions = categoriesList.map(cat => ({ value: cat.value, label: cat.label }));
  
  const paymentMethodOptions = Object.values(PAYMENT_METHODS).map(pm => ({ value: pm.value, label: pm.label }));
  const upiAppOptions = UPI_APPS.map(app => ({ value: app.value, label: app.label }));
  const priorityOptions = Object.values(EXPENSE_PRIORITY).map(p => ({ value: p.value, label: p.label }));

  // Form Validation
  const validate = () => {
    const tempErrors = {};
    if (!description.trim()) {
      tempErrors.description = 'Description is required.';
    }
    
    const amtNum = Number(amount);
    if (!amount) {
      tempErrors.amount = 'Amount is required.';
    } else if (isNaN(amtNum) || amtNum <= 0) {
      tempErrors.amount = 'Amount must be a positive number.';
    }

    if (!category) {
      tempErrors.category = 'Please select a category.';
    }

    if (!date) {
      tempErrors.date = 'Date is required.';
    }

    if (!paymentMethod) {
      tempErrors.paymentMethod = 'Please select a payment method.';
    }

    if (paymentMethod === 'UPI' && !upiApp) {
      tempErrors.upiApp = 'Please select the UPI app used.';
    }

    if (type === 'EXPENSE' && !priority) {
      tempErrors.priority = 'Please specify a priority level.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const formData = {
      type,
      description,
      amount: Number(amount),
      category,
      date,
      payment_method: paymentMethod,
      upi_app: paymentMethod === 'UPI' ? upiApp : '',
      priority: type === 'EXPENSE' ? priority : 'Necessary'
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      
      {/* Description input */}
      <Input
        label="Description"
        id="description"
        type="text"
        placeholder={type === 'INCOME' ? 'e.g. Monthly Salary, Freelance project' : 'e.g. Weekly Groceries, Gas refuel'}
        required
        icon={<IoDocumentTextOutline className="w-5 h-5" />}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Amount Input */}
        <Input
          label="Amount ($)"
          id="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          required
          icon={<IoLogoUsd className="w-5 h-5" />}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          error={errors.amount}
        />

        {/* Date Input */}
        <Input
          label="Transaction Date"
          id="date"
          type="date"
          required
          icon={<IoCalendarOutline className="w-5 h-5" />}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          error={errors.date}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Category selector */}
        <Select
          label="Category"
          id="category"
          required
          options={categoryOptions}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Select category"
          error={errors.category}
        />

        {/* Payment Method selector */}
        <Select
          label="Payment Method"
          id="paymentMethod"
          required
          options={paymentMethodOptions}
          value={paymentMethod}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setUpiApp(''); // Reset upi choice if toggled
          }}
          placeholder="Select payment method"
          error={errors.paymentMethod}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* UPI Apps selection: Conditional on paymentMethod === 'UPI' */}
        {paymentMethod === 'UPI' ? (
          <Select
            label="UPI Application"
            id="upiApp"
            required
            options={upiAppOptions}
            value={upiApp}
            onChange={(e) => setUpiApp(e.target.value)}
            placeholder="Select UPI app"
            error={errors.upiApp}
          />
        ) : <div className="hidden md:block"></div>}

        {/* Expense Priority selector: Conditional on type === 'EXPENSE' */}
        {type === 'EXPENSE' ? (
          <Select
            label="Expense Priority Level"
            id="priority"
            required
            options={priorityOptions}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            placeholder="Select priority level"
            error={errors.priority}
          />
        ) : null}
      </div>

      {/* Action CTA Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-secondary-100">
        <Button onClick={onCancel} variant="outline">
          Cancel
        </Button>
        <Button type="submit" variant={type === 'INCOME' ? 'success' : 'primary'}>
          {initialData ? 'Update Record' : 'Log Transaction'}
        </Button>
      </div>

    </form>
  );
};

export default TransactionForm;
