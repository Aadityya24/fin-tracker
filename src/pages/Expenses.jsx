import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../utils/formatters';
import { useSearchParams } from 'react-router-dom';
import { 
  IoAddOutline, 
  IoTrendingDown, 
  IoSearchOutline, 
  IoTrashOutline, 
  IoCreateOutline,
  IoFilterOutline
} from 'react-icons/io5';
import useFinance from '../hooks/useFinance';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import TransactionForm from '../components/forms/TransactionForm';
import { EXPENSE_PRIORITY } from '../constants/theme';

const Expenses = () => {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinance();
  const [searchParams, setSearchParams] = useSearchParams();

  // Modal open states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Handle opening Add Modal from URL parameters (e.g. from Dashboard quick link)
  useEffect(() => {
    if (searchParams.get('add') === 'true') {
      setIsAddModalOpen(true);
      // Clean up URL query parameters
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  // Extract expense transactions
  const expenses = transactions.filter(t => t.type === 'EXPENSE');

  // Calculate stats
  const totalExpenses = expenses.reduce((sum, t) => sum + Number(t.amount), 0);

  // Filter logic
  const filteredExpenses = expenses.filter(exp => {
    const matchesSearch = 
      exp.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
      exp.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === '' || exp.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesPriority = selectedPriority === '' || exp.priority?.toLowerCase() === selectedPriority.toLowerCase();
    const matchesPayment = selectedPayment === '' || exp.paymentMethod?.toLowerCase() === selectedPayment.toLowerCase();

    return matchesSearch && matchesCategory && matchesPriority && matchesPayment;
  });

  const handleAddSubmit = (data) => {
    addTransaction({ ...data, type: 'EXPENSE' });
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (data) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, { ...data, type: 'EXPENSE' });
      setEditingTransaction(null);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this expense record?')) {
      deleteTransaction(id);
    }
  };

  // Header columns
  const tableHeaders = ['Description', 'Date', 'Category', 'Priority', 'Payment', 'Amount', 'Actions'];
  


  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-secondary-900 tracking-tight">Expense Management</h2>
          <p className="text-xs text-secondary-500 mt-1">Audit, categorize, and log your financial cash outflows</p>
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          variant="primary"
          size="sm"
          icon={<IoAddOutline className="w-5 h-5" />}
        >
          Log Expense
        </Button>
      </div>

      {/* Summary stats card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-l-4 border-l-danger flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-wider block">Total Outflow Sum</span>
            <h3 className="text-3xl font-extrabold text-secondary-900 tracking-tight">{formatCurrency(totalExpenses)}</h3>
            <span className="text-[10px] text-secondary-400 font-semibold">{filteredExpenses.length} active transactions logged</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-danger-50 text-danger">
            <IoTrendingDown className="w-7 h-7" />
          </div>
        </Card>
      </div>

      {/* Advanced Toolbar Filters */}
      <Card className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow w-full">
            <IoSearchOutline className="absolute left-3 top-3 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Search by description or category..."
              className="w-full bg-secondary-50 border border-secondary-100 rounded-xl pl-10 pr-4 py-2 text-sm text-secondary-800 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            variant="outline"
            className="w-full md:w-auto"
            icon={<IoFilterOutline className="w-4 h-4" />}
          >
            {showAdvancedFilters ? 'Hide Filters' : 'More Filters'}
          </Button>
        </div>

        {/* Collapsible advanced filters grids */}
        {showAdvancedFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-secondary-50 animate-slide-down">
            
            {/* Category Filter */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-secondary-400 uppercase">Category</label>
              <select
                className="w-full bg-secondary-50 border border-secondary-100 rounded-xl px-3 py-2 text-xs font-semibold text-secondary-700 focus:outline-none"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Rent">Rent</option>
                <option value="Shopping">Shopping</option>
                <option value="Medical">Medical</option>
                <option value="Education">Education</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Bills">Bills</option>
                <option value="Fuel">Fuel</option>
                <option value="Investment">Investment</option>
                <option value="Others">Others</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-secondary-400 uppercase">Priority Level</label>
              <select
                className="w-full bg-secondary-50 border border-secondary-100 rounded-xl px-3 py-2 text-xs font-semibold text-secondary-700 focus:outline-none"
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
              >
                <option value="">All Priorities</option>
                <option value="Necessary">Necessary</option>
                <option value="Important">Important</option>
                <option value="Good Investment">Good Investment</option>
                <option value="Optional">Optional</option>
                <option value="Luxury">Luxury</option>
                <option value="Avoidable">Avoidable</option>
              </select>
            </div>

            {/* Payment Method Filter */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-secondary-400 uppercase">Payment Method</label>
              <select
                className="w-full bg-secondary-50 border border-secondary-100 rounded-xl px-3 py-2 text-xs font-semibold text-secondary-700 focus:outline-none"
                value={selectedPayment}
                onChange={(e) => setSelectedPayment(e.target.value)}
              >
                <option value="">All Methods</option>
                <option value="Cash">Cash</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Net Banking">Net Banking</option>
                <option value="UPI">UPI</option>
              </select>
            </div>

          </div>
        )}
      </Card>

      {/* Responsive Table Data Grid */}
      <Table 
        headers={tableHeaders}
        emptyMessage="No expense transactions match your filters."
      >
        {filteredExpenses.map((exp) => {
          const pConfig = EXPENSE_PRIORITY[exp.priority?.toUpperCase().replace(' ', '_')] || { bg: '#F1F5F9', color: '#475569' };

          return (
            <tr key={exp.id} className="hover:bg-secondary-50/50 transition-colors">
              <td className="px-6 py-4 font-semibold text-secondary-900">{exp.description}</td>
              <td className="px-6 py-4 text-xs font-medium text-secondary-500">{exp.date}</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary-100 text-secondary-700">
                  {exp.category}
                </span>
              </td>
              <td className="px-6 py-4">
                <Badge 
                  variant="custom" 
                  customBg={pConfig.bg} 
                  customText={pConfig.color}
                >
                  {exp.priority}
                </Badge>
              </td>
              <td className="px-6 py-4 text-xs text-secondary-500 font-medium">
                {exp.paymentMethod} {exp.upiApp ? `(${exp.upiApp})` : ''}
              </td>
              <td className="px-6 py-4 font-bold text-danger text-right sm:text-left">
                -{formatCurrency(exp.amount)}
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingTransaction(exp)}
                    className="p-1.5 hover:bg-secondary-100 text-secondary-600 hover:text-secondary-800 rounded-lg transition-colors cursor-pointer"
                    title="Edit transaction"
                  >
                    <IoCreateOutline className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(exp.id)}
                    className="p-1.5 hover:bg-danger-50 text-danger/80 hover:text-danger rounded-lg transition-colors cursor-pointer"
                    title="Delete transaction"
                  >
                    <IoTrashOutline className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </Table>

      {/* Modal: Add Expense */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Log New Expense Outflow"
      >
        <TransactionForm
          type="EXPENSE"
          onSubmit={handleAddSubmit}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Modal: Edit Expense */}
      <Modal
        isOpen={editingTransaction !== null}
        onClose={() => setEditingTransaction(null)}
        title="Edit Expense Record"
      >
        <TransactionForm
          type="EXPENSE"
          initialData={editingTransaction}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditingTransaction(null)}
        />
      </Modal>

    </div>
  );
};

export default Expenses;
