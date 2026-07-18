import React, { useState, useMemo } from 'react';
import Card from '../ui/Card';
import Modal from '../ui/Modal';
import { formatCurrency } from '../../utils/formatters';
import { IoChevronBack, IoChevronForward, IoCalendarOutline, IoCloseOutline } from 'react-icons/io5';

const ExpenseCalendar = ({ transactions = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter only expenses
  const expenses = useMemo(() => transactions.filter(t => t.type === 'EXPENSE'), [transactions]);

  // Calendar logic
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sunday, 1 = Monday...

  // Create an array of days to render (including blanks for padding)
  const calendarDays = useMemo(() => {
    const days = [];
    // Pad start of month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    // Days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      
      // Calculate total expenses for this day
      const dayExpenses = expenses.filter(e => {
        // Handle ISO string matching
        const txDate = e.date.split('T')[0];
        return txDate === dateString;
      });

      const totalAmount = dayExpenses.reduce((sum, tx) => sum + Number(tx.amount), 0);

      days.push({
        date: i,
        fullDate: dateString,
        totalExpense: totalAmount,
        transactions: dayExpenses,
        isToday: new Date().toISOString().split('T')[0] === dateString
      });
    }
    return days;
  }, [year, month, daysInMonth, firstDayOfMonth, expenses]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleDayClick = (day) => {
    if (!day || day.transactions.length === 0) return;
    setSelectedDate(day);
    setIsModalOpen(true);
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <>
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary-50 text-primary rounded-xl">
              <IoCalendarOutline className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-secondary">Expense Calendar</h3>
              <p className="text-[11px] text-secondary-400 font-medium">Track your daily spending</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button onClick={handlePrevMonth} className="p-2 hover:bg-secondary-50 rounded-lg text-secondary-500 transition-colors">
              <IoChevronBack className="w-5 h-5" />
            </button>
            <span className="text-[14px] font-bold text-secondary min-w-[120px] text-center">
              {monthNames[month]} {year}
            </span>
            <button onClick={handleNextMonth} className="p-2 hover:bg-secondary-50 rounded-lg text-secondary-500 transition-colors">
              <IoChevronForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {/* Weekday headers */}
          {weekDays.map(day => (
            <div key={day} className="text-center text-[10px] font-bold text-secondary-400 uppercase tracking-wider py-2">
              {day}
            </div>
          ))}

          {/* Calendar Grid */}
          {calendarDays.map((day, index) => {
            if (!day) {
              return <div key={`blank-${index}`} className="min-h-[70px] bg-secondary-50/30 rounded-xl border border-secondary-100/50"></div>;
            }

            const hasExpenses = day.totalExpense > 0;
            const isSelected = selectedDate?.fullDate === day.fullDate;

            return (
              <div 
                key={day.fullDate} 
                onClick={() => handleDayClick(day)}
                className={`
                  min-h-[70px] p-2 rounded-xl border transition-all duration-200 relative group
                  ${hasExpenses ? 'cursor-pointer hover:border-primary/50 hover:shadow-sm' : 'cursor-default border-secondary-100/50'}
                  ${day.isToday ? 'bg-primary-50/30 border-primary/30' : 'bg-white'}
                  ${isSelected ? 'ring-2 ring-primary border-primary' : ''}
                `}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[12px] font-bold ${day.isToday ? 'text-primary' : 'text-secondary-600'}`}>
                    {day.date}
                  </span>
                </div>
                
                {hasExpenses && (
                  <div className="mt-2 text-center">
                    <div className="inline-block px-1.5 py-0.5 bg-danger-50 text-danger rounded text-[10px] font-bold truncate max-w-full">
                      {formatCurrency(day.totalExpense)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Transactions Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Expenses for ${selectedDate?.fullDate}`}>
        {selectedDate && selectedDate.transactions.length > 0 ? (
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-danger-50 p-4 rounded-xl mb-4 border border-danger-100">
              <span className="text-[13px] font-bold text-danger-700">Total Spent</span>
              <span className="text-[16px] font-extrabold text-danger">{formatCurrency(selectedDate.totalExpense)}</span>
            </div>
            
            <div className="divide-y divide-secondary-100">
              {selectedDate.transactions.map((tx) => (
                <div key={tx.id} className="py-3 flex justify-between items-center group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-50 flex items-center justify-center text-[12px] font-bold text-secondary-600">
                      {tx.category.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-secondary group-hover:text-primary transition-colors">{tx.category}</p>
                      <p className="text-[11px] text-secondary-400 mt-0.5">{tx.description || tx.paymentMethod || 'No description'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[14px] font-bold text-secondary">
                      {formatCurrency(tx.amount)}
                    </p>
                    <p className="text-[10px] text-secondary-400 font-medium mt-1">
                      {tx.date.split('T')[0]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-secondary-500 py-6 text-sm">No expenses found for this date.</p>
        )}
      </Modal>
    </>
  );
};

export default ExpenseCalendar;
