import {format, startOfMonth, endOfMonth, parseISO, isWithinInterval} from 'date-fns';

export const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatDate = (date: Date | string, formatStr: string = 'dd MMM yyyy'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

export const getMonthStartEnd = (monthStartDate: number, currentDate: Date = new Date()) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  let startDate: Date;
  let endDate: Date;

  if (currentDate.getDate() >= monthStartDate) {
    startDate = new Date(year, month, monthStartDate);
    endDate = new Date(year, month + 1, monthStartDate - 1);
  } else {
    startDate = new Date(year, month - 1, monthStartDate);
    endDate = new Date(year, month, monthStartDate - 1);
  }

  return {startDate, endDate};
};

export const calculateTotalAmount = (
  transactions: any[],
  type: 'income' | 'expense',
): number => {
  return transactions
    .filter(t => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateCategoryWiseExpense = (transactions: any[]) => {
  const categoryMap = new Map<string, number>();

  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      const current = categoryMap.get(t.category) || 0;
      categoryMap.set(t.category, current + t.amount);
    });

  return Array.from(categoryMap.entries()).map(([category, amount]) => ({
    category,
    amount,
  }));
};

export const calculateAccountBalance = (
  transactions: any[],
  accountNumber: string,
): number => {
  return transactions
    .filter(t => t.account === accountNumber)
    .reduce((balance, t) => {
      return t.type === 'income' ? balance + t.amount : balance - t.amount;
    }, 0);
};

export const getUpcomingBills = (bills: any[], days: number = 7): any[] => {
  const today = new Date();
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + days);

  return bills.filter(bill => {
    const billDate = new Date();
    billDate.setDate(bill.reminderDate);
    return isWithinInterval(billDate, {start: today, end: futureDate});
  });
};

export const calculateBudgetProgress = (
  totalExpense: number,
  budget: number,
): number => {
  if (budget === 0) return 0;
  return Math.min((totalExpense / budget) * 100, 100);
};

export const getBudgetStatus = (progress: number): 'good' | 'warning' | 'danger' => {
  if (progress < 70) return 'good';
  if (progress < 90) return 'warning';
  return 'danger';
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePin = (pin: string): boolean => {
  return /^\d{4}$/.test(pin);
};

export const maskAccountNumber = (accountNumber: string): string => {
  if (accountNumber.length <= 4) return accountNumber;
  return 'X'.repeat(accountNumber.length - 4) + accountNumber.slice(-4);
};

export const getMonthName = (monthIndex: number): string => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  return months[monthIndex];
};

export default {
  formatCurrency,
  formatDate,
  getMonthStartEnd,
  calculateTotalAmount,
  calculateCategoryWiseExpense,
  calculateAccountBalance,
  getUpcomingBills,
  calculateBudgetProgress,
  getBudgetStatus,
  validateEmail,
  validatePin,
  maskAccountNumber,
  getMonthName,
};
