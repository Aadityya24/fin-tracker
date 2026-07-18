import React, { useState } from 'react';
import { formatCurrency } from '../utils/formatters';
import { 
  IoBarChartOutline,
  IoCalendarOutline,
  IoPieChartOutline,
  IoTrendingUpOutline,
  IoFilterOutline
} from 'react-icons/io5';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import useFinance from '../hooks/useFinance';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { THEME_COLORS } from '../constants/theme';

const Reports = () => {
  const { transactions } = useFinance();

  // Filters State
  const [filterType, setFilterType] = useState('THIS_MONTH'); // LAST_7_DAYS | THIS_MONTH | LAST_MONTH | THIS_YEAR | CUSTOM
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');



  // Filter transactions based on date window selected
  const getFilteredTransactions = () => {
    return transactions.filter(t => {
      const txDate = new Date(t.date);
      // Set hours to midnight to compare only dates
      txDate.setHours(0,0,0,0);

      let start = null;
      let end = null;

      const now = new Date();
      now.setHours(0,0,0,0);

      if (filterType === 'LAST_7_DAYS') {
        start = new Date();
        start.setDate(start.getDate() - 7);
        start.setHours(0,0,0,0);
        end = now;
      } else if (filterType === 'THIS_MONTH') {
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      } else if (filterType === 'LAST_MONTH') {
        start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        end = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
      } else if (filterType === 'THIS_YEAR') {
        start = new Date(now.getFullYear(), 0, 1);
        end = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
      } else if (filterType === 'CUSTOM') {
        start = startDate ? new Date(startDate) : null;
        if (start) start.setHours(0,0,0,0);
        end = endDate ? new Date(endDate) : null;
        if (end) end.setHours(23, 59, 59, 999);
      }

      if (start && txDate < start) return false;
      if (end && txDate > end) return false;
      return true;
    });
  };

  const filteredTxs = getFilteredTransactions();

  // Aggregate totals
  const totalIncome = filteredTxs
    .filter(t => t.type === 'INCOME')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = filteredTxs
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  // 1. PIE CHART DATA: Category Expense Breakdown
  const expenseCategoriesMap = {};
  filteredTxs
    .filter(t => t.type === 'EXPENSE')
    .forEach(t => {
      expenseCategoriesMap[t.category] = (expenseCategoriesMap[t.category] || 0) + Number(t.amount);
    });

  const pieData = Object.keys(expenseCategoriesMap).map(cat => ({
    name: cat,
    value: expenseCategoriesMap[cat]
  })).sort((a, b) => b.value - a.value);

  // 2. BAR CHART DATA: Group Income vs Expense by Day or Month
  const groupKey = filterType === 'THIS_YEAR' ? 'MONTH' : 'DAY';
  const flowDataMap = {};

  if (groupKey === 'MONTH') {
    // Group by Month (January, February...)
    filteredTxs.forEach(t => {
      const mLabel = new Date(t.date).toLocaleDateString('en-US', { month: 'short' });
      if (!flowDataMap[mLabel]) {
        flowDataMap[mLabel] = { name: mLabel, Income: 0, Expenses: 0 };
      }
      if (t.type === 'INCOME') flowDataMap[mLabel].Income += Number(t.amount);
      if (t.type === 'EXPENSE') flowDataMap[mLabel].Expenses += Number(t.amount);
    });
  } else {
    // Group by Date label
    filteredTxs.forEach(t => {
      const dLabel = new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (!flowDataMap[t.date]) {
        flowDataMap[t.date] = { dateObj: new Date(t.date), label: dLabel, Income: 0, Expenses: 0 };
      }
      if (t.type === 'INCOME') flowDataMap[t.date].Income += Number(t.amount);
      if (t.type === 'EXPENSE') flowDataMap[t.date].Expenses += Number(t.amount);
    });
  }

  // Convert map to sorted array
  const barChartData = groupKey === 'MONTH'
    ? Object.values(flowDataMap)
    : Object.values(flowDataMap)
        .sort((a, b) => a.dateObj - b.dateObj)
        .map(item => ({ name: item.label, Income: item.Income, Expenses: item.Expenses }));

  // 3. LINE CHART DATA: Running Cash Balance Trend
  let cumulativeBalance = 0;
  const runningTxs = [...filteredTxs].sort((a, b) => new Date(a.date) - new Date(b.date));
  const lineChartData = runningTxs.map(t => {
    const change = t.type === 'INCOME' ? Number(t.amount) : -Number(t.amount);
    cumulativeBalance += change;
    const label = new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return {
      name: label,
      Balance: cumulativeBalance
    };
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-black text-secondary-900 tracking-tight">Reports & Analytics</h2>
        <p className="text-xs text-secondary-500 mt-1">Deep analysis of cash flow operations, category breakdowns, and net growth trends</p>
      </div>

      {/* Date Filter Selection Tool */}
      <Card className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-secondary-700">
            <IoFilterOutline className="w-5 h-5 text-primary" />
            <span>Date Scope:</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 flex-grow">
            {['LAST_7_DAYS', 'THIS_MONTH', 'LAST_MONTH', 'THIS_YEAR', 'CUSTOM'].map(opt => (
              <button
                key={opt}
                onClick={() => setFilterType(opt)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  filterType === opt
                    ? 'bg-primary border-primary text-white shadow-md shadow-primary/10'
                    : 'bg-white border-secondary-150 text-secondary-600 hover:bg-secondary-50'
                }`}
              >
                {opt.replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Custom date picker triggers */}
        {filterType === 'CUSTOM' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-secondary-50 animate-slide-down">
            <Input
              label="Start Date"
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              icon={<IoCalendarOutline />}
            />
            <Input
              label="End Date"
              id="endDate"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              icon={<IoCalendarOutline />}
            />
          </div>
        )}
      </Card>

      {/* Analytics Summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-5 flex flex-col justify-between">
          <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Scope Inflow</span>
          <h4 className="text-2xl font-black text-success mt-2">+{formatCurrency(totalIncome)}</h4>
        </Card>
        <Card className="p-5 flex flex-col justify-between">
          <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Scope Outflow</span>
          <h4 className="text-2xl font-black text-danger mt-2">-{formatCurrency(totalExpense)}</h4>
        </Card>
        <Card className="p-5 flex flex-col justify-between">
          <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">Scope Net Balance</span>
          <h4 className={`text-2xl font-black mt-2 ${balance >= 0 ? 'text-primary' : 'text-danger'}`}>
            {balance >= 0 ? '+' : ''}{formatCurrency(balance)}
          </h4>
        </Card>
      </div>

      {/* Grid: Charts visualizers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Cash Flow Comparison Bar Chart */}
        <Card className="p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-secondary-900 flex items-center gap-1.5">
              <IoBarChartOutline className="w-5 h-5 text-primary" />
              <span>Cash Flow Comparison</span>
            </h3>
            <p className="text-[10px] text-secondary-400 mt-0.5">Comparative review of income and expenses</p>
          </div>
          
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F8FAFC" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '12px', color: '#FFF', fontSize: '11px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Income" fill="#22C55E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expenses" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Balance Line Chart Trend */}
        <Card className="p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-secondary-900 flex items-center gap-1.5">
              <IoTrendingUpOutline className="w-5 h-5 text-success" />
              <span>Cumulative Balance Trend</span>
            </h3>
            <p className="text-[10px] text-secondary-400 mt-0.5">Running balance accumulation trend</p>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F8FAFC" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} />
                <YAxis stroke="#94A3B8" fontSize={9} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '12px', color: '#FFF', fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="Balance" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Pie Chart Expense breakdown */}
        <Card className="p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-secondary-900 flex items-center gap-1.5">
              <IoPieChartOutline className="w-5 h-5 text-warning" />
              <span>Expense Categories Breakdown</span>
            </h3>
            <p className="text-[10px] text-secondary-400 mt-0.5">Distribution of expenses by category shares</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            {/* Pie Chart */}
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '12px', color: '#FFF', fontSize: '11px' }}
                  />
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={THEME_COLORS.chartColors[index % THEME_COLORS.chartColors.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Category legends with exact values */}
            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-2">
              {pieData.map((item, idx) => {
                const color = THEME_COLORS.chartColors[idx % THEME_COLORS.chartColors.length];
                const pct = totalExpense > 0 ? Math.round((item.value / totalExpense) * 100) : 0;
                
                return (
                  <div key={item.name} className="flex items-center justify-between text-xs font-semibold text-secondary-700">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }}></span>
                      {item.name}
                    </span>
                    <span>
                      {formatCurrency(item.value)} <span className="text-secondary-400 font-normal">({pct}%)</span>
                    </span>
                  </div>
                );
              })}

              {pieData.length === 0 && (
                <div className="text-center text-xs text-secondary-400 py-12">
                  No expense records logged in scope.
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Category list analysis details card */}
        <Card className="p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-secondary-900">Highest Spending Outlets</h3>
            <p className="text-[10px] text-secondary-400 mt-0.5">Top expense categories prioritized by values</p>
          </div>
          
          <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
            {pieData.map((item, idx) => {
              const color = THEME_COLORS.chartColors[idx % THEME_COLORS.chartColors.length];
              const percent = totalExpense > 0 ? Math.round((item.value / totalExpense) * 100) : 0;

              return (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-secondary-800">
                    <span>{item.name}</span>
                    <span>{formatCurrency(item.value)} <span className="text-secondary-400 font-normal">({percent}%)</span></span>
                  </div>
                  {/* Progress Line */}
                  <div className="h-2 bg-secondary-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-300"
                      style={{ backgroundColor: color, width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}

            {pieData.length === 0 && (
              <div className="text-center text-xs text-secondary-400 py-12">
                No active metrics.
              </div>
            )}
          </div>
        </Card>

      </div>
    </div>
  );
};

export default Reports;
