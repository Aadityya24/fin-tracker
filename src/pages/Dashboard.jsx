import React from 'react';
import { formatCurrency } from '../utils/formatters';
import { Link } from 'react-router-dom';
import { 
  IoTrendingUp, 
  IoTrendingDown, 
  IoWallet, 
  IoFlag, 
  IoCash,
  IoArrowForwardOutline,
  IoAddOutline,
  IoCalendarOutline
} from 'react-icons/io5';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import useFinance from '../hooks/useFinance';
import MetricCard from '../components/cards/MetricCard';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { EXPENSE_PRIORITY } from '../constants/theme';
import ExpenseCalendar from '../components/calendar/ExpenseCalendar';

const Dashboard = () => {
  const { 
    transactions, 
    budgets, 
    savingsGoals, 
    totalIncome, 
    totalExpenses, 
    remainingBalance, 
    totalSavings, 
    netWorth,
    dashboardSummary,
    fetchDashboardSummary
  } = useFinance();

  React.useEffect(() => {
    fetchDashboardSummary();
  }, [fetchDashboardSummary]);

  // Use dashboardSummary if available, fallback to client calculations
  const displayIncome = dashboardSummary?.totalIncome ?? dashboardSummary?.total_income ?? totalIncome;
  const displayExpenses = dashboardSummary?.totalExpenses ?? dashboardSummary?.total_expenses ?? totalExpenses;
  const displayBalance = dashboardSummary?.remainingBalance ?? dashboardSummary?.remaining_balance ?? remainingBalance;
  const displaySavings = dashboardSummary?.totalSavings ?? dashboardSummary?.total_savings ?? totalSavings;
  const displayNetWorth = dashboardSummary?.netWorth ?? dashboardSummary?.net_worth ?? netWorth;




  // Compile last 10 days dynamic transaction trends for charting
  const last10Days = Array.from({ length: 10 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - idx);
    return d.toISOString().split('T')[0];
  }).reverse();

  const chartData = last10Days.map(date => {
    const dateTxs = transactions.filter(t => t.date === date);
    const inc = dateTxs.filter(t => t.type === 'INCOME').reduce((s, t) => s + Number(t.amount), 0);
    const exp = dateTxs.filter(t => t.type === 'EXPENSE').reduce((s, t) => s + Number(t.amount), 0);
    const label = new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return { name: label, Income: inc, Expenses: exp };
  });

  // Get recent 5 transactions
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title section with Add trigger quick actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-secondary-900 tracking-tight">Financial Overview</h2>
          <p className="text-xs text-secondary-500 mt-1">Real-time summaries of your accounts and budgets</p>
        </div>
        <div className="flex gap-2">
          <Link to="/income?add=true">
            <button className="flex items-center gap-1.5 px-4 py-2 bg-success text-white text-xs font-bold rounded-xl hover:bg-success-dark transition-all transform hover:scale-[1.02] cursor-pointer">
              <IoAddOutline className="w-4 h-4" />
              <span>Record Income</span>
            </button>
          </Link>
          <Link to="/expenses?add=true">
            <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-dark transition-all transform hover:scale-[1.02] cursor-pointer">
              <IoAddOutline className="w-4 h-4" />
              <span>Log Expense</span>
            </button>
          </Link>
        </div>
      </div>

      {/* 5 Core Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Total Income"
          value={formatCurrency(displayIncome)}
          icon={IoTrendingUp}
          variant="success"
        />
        <MetricCard
          title="Total Expenses"
          value={formatCurrency(displayExpenses)}
          icon={IoTrendingDown}
          variant="danger"
        />
        <MetricCard
          title="Remaining Balance"
          value={formatCurrency(displayBalance)}
          icon={IoWallet}
          variant={displayBalance >= 0 ? "primary" : "danger"}
        />
        <MetricCard
          title="Total Savings"
          value={formatCurrency(displaySavings)}
          icon={IoFlag}
          variant="warning"
        />
        <MetricCard
          title="Net Worth"
          value={formatCurrency(displayNetWorth)}
          icon={IoCash}
          variant="primary"
        />
      </div>

      {/* Grid: Charts + Side Summary columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart Area */}
        <Card className="p-6 lg:col-span-2 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-secondary-900">Cash Flow History</h3>
              <p className="text-xs text-secondary-400 mt-0.5">Income vs Expenses over the past 10 days</p>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5 text-success">
                <span className="h-2 w-2 rounded-full bg-success"></span>
                <span>Income</span>
              </div>
              <div className="flex items-center gap-1.5 text-danger">
                <span className="h-2 w-2 rounded-full bg-danger"></span>
                <span>Expenses</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '12px', color: '#FFF', fontSize: '12px' }}
                  labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="Income" stroke="#22C55E" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="Expenses" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Budgets Progress Tracker Card */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-secondary-900">Active Budgets</h3>
              <Link to="/budget" className="text-xs text-primary font-bold hover:underline flex items-center gap-0.5">
                <span>Manage</span>
                <IoArrowForwardOutline />
              </Link>
            </div>
            <p className="text-xs text-secondary-400 mb-6">Track your spending allowances by category</p>
            
            <div className="space-y-5">
              {budgets.slice(0, 4).map(b => {
                // Calculate category total expense
                const categoryExpense = transactions
                  .filter(t => t.type === 'EXPENSE' && t.category.toLowerCase() === b.category.toLowerCase())
                  .reduce((sum, t) => sum + Number(t.amount), 0);
                
                const percent = Math.min(Math.round((categoryExpense / b.limit_amount) * 100), 100);
                const isOver = categoryExpense > b.limit_amount;
                const isNear = categoryExpense > 0.8 * b.limit_amount;

                return (
                  <div key={b.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-secondary-800">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-primary"></span>
                        {b.category}
                      </span>
                      <span>
                        {formatCurrency(categoryExpense)} <span className="text-secondary-400 font-normal">/ {formatCurrency(b.limit_amount)}</span>
                      </span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="h-2 bg-secondary-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          isOver ? 'bg-danger' : isNear ? 'bg-warning' : 'bg-success'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              
              {budgets.length === 0 && (
                <div className="text-center text-xs text-secondary-400 py-6">
                  No budgets configured.
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Grid: Recent Transactions + Savings Goals Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Transactions Cards */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-secondary-900">Recent Transactions</h3>
              <p className="text-xs text-secondary-400 mt-0.5">Your latest financial operations</p>
            </div>
            <Link to="/expenses" className="text-xs text-primary font-bold hover:underline flex items-center gap-0.5">
              <span>View All</span>
              <IoArrowForwardOutline />
            </Link>
          </div>

          <div className="space-y-3.5">
            {recentTransactions.map((tx) => {
              const priorityConfig = EXPENSE_PRIORITY[tx.priority?.toUpperCase().replace(' ', '_')] || {};
              const isIncome = tx.type === 'INCOME';

              return (
                <div 
                  key={tx.id} 
                  className="flex items-center justify-between p-3.5 bg-secondary-50/50 hover:bg-secondary-50 border border-secondary-100 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Visual type tag icon */}
                    <div className={`p-2.5 rounded-xl ${isIncome ? 'bg-success-50 text-success' : 'bg-danger-50 text-danger'} flex-shrink-0`}>
                      {isIncome ? <IoTrendingUp className="w-5 h-5" /> : <IoTrendingDown className="w-5 h-5" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-secondary-900 truncate">
                        {tx.description || tx.category}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-semibold text-secondary-400 uppercase">
                          {tx.category}
                        </span>
                        <span className="text-[10px] text-secondary-300">•</span>
                        <span className="text-[10px] font-medium text-secondary-400 flex items-center gap-1">
                          <IoCalendarOutline />
                          {tx.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right side details (amount + badge) */}
                  <div className="text-right flex items-center gap-4">
                    {!isIncome && tx.priority && (
                      <Badge 
                        variant="custom" 
                        customBg={priorityConfig.bg} 
                        customText={priorityConfig.color}
                        className="hidden sm:inline-block"
                      >
                        {tx.priority}
                      </Badge>
                    )}
                    <span className={`text-sm font-extrabold tracking-tight ${isIncome ? 'text-success' : 'text-danger'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                  </div>
                </div>
              );
            })}

            {recentTransactions.length === 0 && (
              <div className="text-center text-xs text-secondary-400 py-8">
                No recent transactions found. Create one above!
              </div>
            )}
          </div>
        </Card>

        {/* Savings Goals overview */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-secondary-900">Savings Goals</h3>
            <Link to="/savings" className="text-xs text-primary font-bold hover:underline flex items-center gap-0.5">
              <span>Manage</span>
              <IoArrowForwardOutline />
            </Link>
          </div>
          <p className="text-xs text-secondary-400 mb-6">Keep tabs on your long term funding goals</p>

          <div className="space-y-5">
            {savingsGoals.slice(0, 3).map(goal => {
              const percent = Math.min(Math.round((goal.saved_amount / goal.target_amount) * 100), 100);
              
              return (
                <div key={goal.id} className="p-4 bg-secondary-50/50 rounded-xl border border-secondary-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-secondary-900">{goal.name}</h4>
                      <p className="text-[10px] text-secondary-400 mt-0.5">Target date: {goal.deadline}</p>
                    </div>
                    <Badge variant="primary">{percent}%</Badge>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] text-secondary-500 font-semibold">
                      <span>Saved: {formatCurrency(goal.saved_amount)}</span>
                      <span>Goal: {formatCurrency(goal.target_amount)}</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="h-1.5 bg-secondary-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-warning rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {savingsGoals.length === 0 && (
              <div className="text-center text-xs text-secondary-400 py-6">
                No active savings goals found.
              </div>
            )}
          </div>
        </Card>

      </div>

      {/* Expense Calendar Section */}
      <div className="pt-4">
        <ExpenseCalendar transactions={transactions} />
      </div>
    </div>
  );
};

export default Dashboard;
