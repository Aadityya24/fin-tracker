export const THEME_COLORS = {
  primary: '#2563EB',
  secondary: '#0F172A',
  success: '#22C55E',
  danger: '#EF4444',
  warning: '#F59E0B',
  background: '#F8FAFC',
  
  // Chart specific color schemes
  chartColors: [
    '#2563EB', // Primary
    '#10B981', // Emerald/Success
    '#F59E0B', // Warning
    '#EF4444', // Danger
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#06B6D4', // Cyan
    '#F97316', // Orange
  ]
};

export const TRANSACTION_CATEGORIES = {
  INCOME: [
    { value: 'Salary', label: 'Salary', icon: 'salary', color: '#22C55E' },
    { value: 'Freelance', label: 'Freelance', icon: 'freelance', color: '#10B981' },
    { value: 'Investments', label: 'Investments', icon: 'investment', color: '#06B6D4' },
    { value: 'Rent', label: 'Rental Income', icon: 'rent', color: '#8B5CF6' },
    { value: 'Refunds', label: 'Refunds', icon: 'refund', color: '#F59E0B' },
    { value: 'Others', label: 'Others', icon: 'others', color: '#64748B' },
  ],
  EXPENSE: [
    { value: 'Food', label: 'Food', color: '#EF4444' },
    { value: 'Travel', label: 'Travel', color: '#F97316' },
    { value: 'Rent', label: 'Rent', color: '#8B5CF6' },
    { value: 'Shopping', label: 'Shopping', color: '#EC4899' },
    { value: 'Medical', label: 'Medical', color: '#EF4444' },
    { value: 'Education', label: 'Education', color: '#3B82F6' },
    { value: 'Entertainment', label: 'Entertainment', color: '#10B981' },
    { value: 'Bills', label: 'Bills', color: '#F59E0B' },
    { value: 'Fuel', label: 'Fuel', color: '#D97706' },
    { value: 'Investment', label: 'Investment', color: '#06B6D4' },
    { value: 'Others', label: 'Others', color: '#64748B' }
  ]
};

export const EXPENSE_PRIORITY = {
  NECESSARY: { value: 'Necessary', label: 'Necessary', color: '#DC2626', bg: '#FEE2E2' },
  IMPORTANT: { value: 'Important', label: 'Important', color: '#EA580C', bg: '#FFEDD5' },
  GOOD_INVESTMENT: { value: 'Good Investment', label: 'Good Investment', color: '#2563EB', bg: '#DBEAFE' },
  OPTIONAL: { value: 'Optional', label: 'Optional', color: '#0D9488', bg: '#CCFBF1' },
  LUXURY: { value: 'Luxury', label: 'Luxury', color: '#7C3AED', bg: '#EDE9FE' },
  AVOIDABLE: { value: 'Avoidable', label: 'Avoidable', color: '#4B5563', bg: '#F3F4F6' }
};

export const PAYMENT_METHODS = {
  CASH: { value: 'Cash', label: 'Cash' },
  DEBIT_CARD: { value: 'Debit Card', label: 'Debit Card' },
  CREDIT_CARD: { value: 'Credit Card', label: 'Credit Card' },
  NET_BANKING: { value: 'Net Banking', label: 'Net Banking' },
  UPI: { value: 'UPI', label: 'UPI' }
};

export const UPI_APPS = [
  { value: 'Google Pay', label: 'Google Pay' },
  { value: 'PhonePe', label: 'PhonePe' },
  { value: 'Paytm', label: 'Paytm' },
  { value: 'BHIM', label: 'BHIM' },
  { value: 'Amazon Pay', label: 'Amazon Pay' },
  { value: 'CRED', label: 'CRED' }
];
