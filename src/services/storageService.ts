import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  USER_DATA: '@exptra_user_data',
  SETTINGS: '@exptra_settings',
  TRANSACTIONS: '@exptra_transactions',
  ACCOUNTS: '@exptra_accounts',
  BILLS: '@exptra_bills',
  PIN: '@exptra_pin',
  LAST_SMS_READ: '@exptra_last_sms_read',
};

export const storeData = async (key: string, value: any): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error('Error storing data:', error);
    throw error;
  }
};

export const getData = async (key: string): Promise<any> => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error getting data:', error);
    throw error;
  }
};

export const removeData = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing data:', error);
    throw error;
  }
};

export const clearAll = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing storage:', error);
    throw error;
  }
};

// Specific storage functions
export const storeUserData = async (userData: any): Promise<void> => {
  await storeData(KEYS.USER_DATA, userData);
};

export const getUserData = async (): Promise<any> => {
  return await getData(KEYS.USER_DATA);
};

export const storeSettings = async (settings: any): Promise<void> => {
  await storeData(KEYS.SETTINGS, settings);
};

export const getSettings = async (): Promise<any> => {
  return await getData(KEYS.SETTINGS);
};

export const storeTransactions = async (transactions: any[]): Promise<void> => {
  await storeData(KEYS.TRANSACTIONS, transactions);
};

export const getTransactions = async (): Promise<any[]> => {
  return (await getData(KEYS.TRANSACTIONS)) || [];
};

export const storeAccounts = async (accounts: any[]): Promise<void> => {
  await storeData(KEYS.ACCOUNTS, accounts);
};

export const getAccounts = async (): Promise<any[]> => {
  return (await getData(KEYS.ACCOUNTS)) || [];
};

export const storeBills = async (bills: any[]): Promise<void> => {
  await storeData(KEYS.BILLS, bills);
};

export const getBills = async (): Promise<any[]> => {
  return (await getData(KEYS.BILLS)) || [];
};

export const storePin = async (pin: string): Promise<void> => {
  await storeData(KEYS.PIN, pin);
};

export const getPin = async (): Promise<string | null> => {
  return await getData(KEYS.PIN);
};

export const removePin = async (): Promise<void> => {
  await removeData(KEYS.PIN);
};

export const storeLastSmsRead = async (date: Date): Promise<void> => {
  await storeData(KEYS.LAST_SMS_READ, date.toISOString());
};

export const getLastSmsRead = async (): Promise<Date | null> => {
  const dateStr = await getData(KEYS.LAST_SMS_READ);
  return dateStr ? new Date(dateStr) : null;
};

export default {
  storeData,
  getData,
  removeData,
  clearAll,
  storeUserData,
  getUserData,
  storeSettings,
  getSettings,
  storeTransactions,
  getTransactions,
  storeAccounts,
  getAccounts,
  storeBills,
  getBills,
  storePin,
  getPin,
  removePin,
  storeLastSmsRead,
  getLastSmsRead,
  KEYS,
};
