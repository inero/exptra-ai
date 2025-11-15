export interface User {
  uid: string;
  email: string;
  nickname?: string;
  monthStartDate?: number;
  monthlyBudget?: number;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  account: string;
  description: string;
  date: Date;
  smsId?: string;
  isManual: boolean;
  createdAt: Date;
}

export interface Account {
  id: string;
  userId: string;
  bankName: string;
  accountNumber: string;
  accountType: string;
  balance: number;
  isActive: boolean;
  createdAt: Date;
}

export interface Bill {
  id: string;
  userId: string;
  name: string;
  category: string;
  amount: number;
  accountNumber: string;
  billingDate: number;
  dueDate: number;
  reminderDate: number;
  isActive: boolean;
  history: BillHistory[];
  createdAt: Date;
}

export interface BillHistory {
  id: string;
  billId: string;
  amount: number;
  paidDate: Date;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  type: 'income' | 'expense' | 'bill';
  isCustom: boolean;
}

export interface Settings {
  userId: string;
  nickname: string;
  monthlyBudget: number;
  monthStartDate: number;
  showBalance: boolean;
  pinEnabled: boolean;
  pin?: string;
  backupEnabled: boolean;
  lastSmsRead?: Date;
}

export interface SMSMessage {
  id: string;
  body: string;
  address: string;
  date: number;
}

export interface ParsedTransaction {
  amount: number;
  type: 'credit' | 'debit';
  accountNumber?: string;
  bankName?: string;
  merchant?: string;
  date: Date;
}

export default {
  User,
  Transaction,
  Account,
  Bill,
  BillHistory,
  Category,
  Settings,
  SMSMessage,
  ParsedTransaction,
};
