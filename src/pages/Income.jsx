import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../utils/formatters';
import { useSearchParams } from 'react-router-dom';
import { IoAddOutline, IoTrendingUp, IoSearchOutline, IoTrashOutline, IoCreateOutline } from 'react-icons/io5';
import useFinance from '../hooks/useFinance';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import TransactionForm from '../components/forms/TransactionForm';

const Income = () => {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinance();
  const [searchParams, setSearchParams] = useSearchParams();

  // Modal open states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Handle opening Add Modal from URL parameters (e.g. from Dashboard quick link)
  useEffect(() => {
    if (searchParams.get('add') === 'true') {
      setIsAddModalOpen(true);
      // Clean up URL query parameters
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  // Extract income transactions
  const incomes = transactions.filter(t => t.type === 'INCOME');

  // Calculate stats
  const totalIncome = incomes.reduce((sum, t) => sum + Number(t.amount), 0);

  // Filter logic
  const filteredIncomes = incomes.filter(inc => {
    const matchesSearch = 
      inc.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
      inc.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === '' || inc.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const handleAddSubmit = (data) => {
    addTransaction({ ...data, type: 'INCOME' });
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (data) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, { ...data, type: 'INCOME' });
      setEditingTransaction(null);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this income entry?')) {
      deleteTransaction(id);
    }
  };

  // Header columns
  const tableHeaders = ['Description', 'Date', 'Category', 'Payment Method', 'Amount', 'Actions'];
  


  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-secondary-900 tracking-tight">Income Management</h2>
          <p className="text-xs text-secondary-500 mt-1">Track and manage your revenue streams and cash inflows</p>
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          variant="success"
          size="sm"
          icon={<IoAddOutline className="w-5 h-5" />}
        >
          Add Income
        </Button>
      </div>

      {/* Summary card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-l-4 border-l-success flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-wider block">Total Inflow Balance</span>
            <h3 className="text-3xl font-extrabold text-secondary-900 tracking-tight">{formatCurrency(totalIncome)}</h3>
            <span className="text-[10px] text-secondary-400 font-semibold">{filteredIncomes.length} active logs found</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-success-50 text-success">
            <IoTrendingUp className="w-7 h-7" />
          </div>
        </Card>
      </div>

      {/* Filtering Actions Toolbar */}
      <Card className="p-4 flex flex-col md:flex-row md:items-center gap-4">
        <div className="relative flex-grow">
          <IoSearchOutline className="absolute left-3 top-3 w-5 h-5 text-secondary-400" />
          <input
            type="text"
            placeholder="Search by description or category..."
            className="w-full bg-secondary-50 border border-secondary-100 rounded-xl pl-10 pr-4 py-2 text-sm text-secondary-800 focus:outline-none focus:bg-white focus:border-success focus:ring-2 focus:ring-success/10 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="w-full md:w-48">
          <select
            className="w-full bg-secondary-50 border border-secondary-100 rounded-xl px-3 py-2 text-sm text-secondary-800 focus:outline-none focus:bg-white focus:border-success focus:ring-2 focus:ring-success/10 transition-all appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/></svg>")`, backgroundPosition: 'right 12px center', backgroundSize: '16px', backgroundRepeat: 'no-repeat' }}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Salary">Salary</option>
            <option value="Freelance">Freelance</option>
            <option value="Investments">Investments</option>
            <option value="Rent">Rental Income</option>
            <option value="Refunds">Refunds</option>
            <option value="Others">Others</option>
          </select>
        </div>
      </Card>

      {/* Data Table */}
      <Table 
        headers={tableHeaders}
        emptyMessage="No income records matching the selection filter."
      >
        {filteredIncomes.map((inc) => (
          <tr key={inc.id} className="hover:bg-secondary-50/50 transition-colors">
            <td className="px-6 py-4 font-semibold text-secondary-900">{inc.description}</td>
            <td className="px-6 py-4 text-xs font-medium text-secondary-500">{inc.date}</td>
            <td className="px-6 py-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-50 text-success-600 border border-success-100">
                {inc.category}
              </span>
            </td>
            <td className="px-6 py-4 text-xs text-secondary-500 font-medium">
              {inc.paymentMethod} {inc.upiApp ? `(${inc.upiApp})` : ''}
            </td>
            <td className="px-6 py-4 font-bold text-success text-right sm:text-left">
              +{formatCurrency(inc.amount)}
            </td>
            <td className="px-6 py-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setEditingTransaction(inc)}
                  className="p-1.5 hover:bg-secondary-100 text-secondary-600 hover:text-secondary-800 rounded-lg transition-colors cursor-pointer"
                  title="Edit entry"
                >
                  <IoCreateOutline className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(inc.id)}
                  className="p-1.5 hover:bg-danger-50 text-danger/80 hover:text-danger rounded-lg transition-colors cursor-pointer"
                  title="Delete entry"
                >
                  <IoTrashOutline className="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {/* Modal: Add Income */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Record New Income Inflow"
      >
        <TransactionForm
          type="INCOME"
          onSubmit={handleAddSubmit}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Modal: Edit Income */}
      <Modal
        isOpen={editingTransaction !== null}
        onClose={() => setEditingTransaction(null)}
        title="Edit Income Record"
      >
        <TransactionForm
          type="INCOME"
          initialData={editingTransaction}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditingTransaction(null)}
        />
      </Modal>

    </div>
  );
};

export default Income;
