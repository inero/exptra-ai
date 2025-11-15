import {firestore} from '../config/firebase';
import type {User, Settings, Transaction, Account, Bill} from '../types';

const db = firestore();

// User operations
export const createUserProfile = async (
  uid: string,
  userData: Partial<User>,
): Promise<void> => {
  try {
    await db.collection('users').doc(uid).set({
      ...userData,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getUserProfile = async (uid: string): Promise<User | null> => {
  try {
    const doc = await db.collection('users').doc(uid).get();
    if (doc.exists) {
      return {id: doc.id, ...doc.data()} as User;
    }
    return null;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Settings operations
export const saveSettings = async (
  userId: string,
  settings: Settings,
): Promise<void> => {
  try {
    await db.collection('settings').doc(userId).set(settings);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getSettings = async (userId: string): Promise<Settings | null> => {
  try {
    const doc = await db.collection('settings').doc(userId).get();
    if (doc.exists) {
      return doc.data() as Settings;
    }
    return null;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Transaction operations
export const addTransaction = async (
  transaction: Omit<Transaction, 'id'>,
): Promise<string> => {
  try {
    const docRef = await db.collection('transactions').add({
      ...transaction,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getTransactions = async (
  userId: string,
  startDate?: Date,
  endDate?: Date,
): Promise<Transaction[]> => {
  try {
    let query = db
      .collection('transactions')
      .where('userId', '==', userId)
      .orderBy('date', 'desc');

    if (startDate) {
      query = query.where('date', '>=', startDate);
    }
    if (endDate) {
      query = query.where('date', '<=', endDate);
    }

    const snapshot = await query.get();
    return snapshot.docs.map(doc => ({id: doc.id, ...doc.data()} as Transaction));
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const updateTransaction = async (
  transactionId: string,
  updates: Partial<Transaction>,
): Promise<void> => {
  try {
    await db.collection('transactions').doc(transactionId).update(updates);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const deleteTransaction = async (transactionId: string): Promise<void> => {
  try {
    await db.collection('transactions').doc(transactionId).delete();
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Account operations
export const addAccount = async (account: Omit<Account, 'id'>): Promise<string> => {
  try {
    const docRef = await db.collection('accounts').add({
      ...account,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getAccounts = async (userId: string): Promise<Account[]> => {
  try {
    const snapshot = await db
      .collection('accounts')
      .where('userId', '==', userId)
      .get();
    return snapshot.docs.map(doc => ({id: doc.id, ...doc.data()} as Account));
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const updateAccount = async (
  accountId: string,
  updates: Partial<Account>,
): Promise<void> => {
  try {
    await db.collection('accounts').doc(accountId).update(updates);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Bill operations
export const addBill = async (bill: Omit<Bill, 'id'>): Promise<string> => {
  try {
    const docRef = await db.collection('bills').add({
      ...bill,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getBills = async (userId: string): Promise<Bill[]> => {
  try {
    const snapshot = await db
      .collection('bills')
      .where('userId', '==', userId)
      .where('isActive', '==', true)
      .get();
    return snapshot.docs.map(doc => ({id: doc.id, ...doc.data()} as Bill));
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const updateBill = async (
  billId: string,
  updates: Partial<Bill>,
): Promise<void> => {
  try {
    await db.collection('bills').doc(billId).update(updates);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export default {
  createUserProfile,
  getUserProfile,
  saveSettings,
  getSettings,
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  addAccount,
  getAccounts,
  updateAccount,
  addBill,
  getBills,
  updateBill,
};
