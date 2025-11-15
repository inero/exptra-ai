import {PermissionsAndroid, Platform} from 'react-native';
import SmsAndroid from 'react-native-sms';
import type {SMSMessage, ParsedTransaction} from '../types';

// Bank name patterns
const BANK_PATTERNS = {
  HDFC: /hdfc|hdfcbank/i,
  ICICI: /icici|icicibank/i,
  SBI: /sbi|statebank/i,
  AXIS: /axis|axisbank/i,
  KOTAK: /kotak|kotakbank/i,
  PNB: /pnb|punjab national/i,
  BOB: /bob|bank of baroda/i,
  CANARA: /canara|canarabank/i,
  IDBI: /idbi|idbibank/i,
  YES: /yes|yesbank/i,
  INDUSIND: /indusind/i,
  PAYTM: /paytm/i,
  PHONEPE: /phonepe/i,
  GOOGLEPAY: /google pay|gpay/i,
  AMAZONPAY: /amazon pay/i,
};

// Transaction patterns
const TRANSACTION_PATTERNS = {
  debit: /debited|debit|withdrawn|paid|spent|purchase/i,
  credit: /credited|credit|received|deposited/i,
  amount: /(?:rs\.?|inr)\s*(\d+(?:,\d+)*(?:\.\d{2})?)/i,
  accountNumber: /a\/c\s*(?:no\.?|number)?\s*[x*]*(\d{4})/i,
};

export const requestSMSPermission = async (): Promise<boolean> => {
  if (Platform.OS !== 'android') {
    return false;
  }

  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.READ_SMS,
      {
        title: 'SMS Permission',
        message: 'Exptra-AI needs access to your SMS messages to track transactions',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (error) {
    console.error('SMS Permission Error:', error);
    return false;
  }
};

export const readAllSMS = async (): Promise<SMSMessage[]> => {
  if (Platform.OS !== 'android') {
    return [];
  }

  return new Promise((resolve, reject) => {
    SmsAndroid.list(
      JSON.stringify({
        box: 'inbox',
        maxCount: 1000,
      }),
      (fail: string) => {
        console.error('Failed to read SMS:', fail);
        reject(new Error(fail));
      },
      (count: number, smsList: string) => {
        try {
          const messages = JSON.parse(smsList) as SMSMessage[];
          resolve(messages);
        } catch (error) {
          reject(error);
        }
      },
    );
  });
};

export const detectBankName = (message: string): string | null => {
  for (const [bank, pattern] of Object.entries(BANK_PATTERNS)) {
    if (pattern.test(message)) {
      return bank;
    }
  }
  return null;
};

export const parseTransaction = (sms: SMSMessage): ParsedTransaction | null => {
  const {body, date} = sms;

  // Check if it's a transaction SMS
  const isDebit = TRANSACTION_PATTERNS.debit.test(body);
  const isCredit = TRANSACTION_PATTERNS.credit.test(body);

  if (!isDebit && !isCredit) {
    return null;
  }

  // Extract amount
  const amountMatch = body.match(TRANSACTION_PATTERNS.amount);
  if (!amountMatch) {
    return null;
  }

  const amount = parseFloat(amountMatch[1].replace(/,/g, ''));

  // Extract account number
  const accountMatch = body.match(TRANSACTION_PATTERNS.accountNumber);
  const accountNumber = accountMatch ? accountMatch[1] : undefined;

  // Detect bank
  const bankName = detectBankName(body) || undefined;

  // Try to extract merchant name (basic logic)
  let merchant: string | undefined;
  const atMatch = body.match(/at\s+([A-Z\s]+)/i);
  const toMatch = body.match(/to\s+([A-Z\s]+)/i);
  if (atMatch) {
    merchant = atMatch[1].trim();
  } else if (toMatch) {
    merchant = toMatch[1].trim();
  }

  return {
    amount,
    type: isDebit ? 'debit' : 'credit',
    accountNumber,
    bankName,
    merchant,
    date: new Date(date),
  };
};

export const filterBankingSMS = (messages: SMSMessage[]): SMSMessage[] => {
  return messages.filter(msg => {
    const hasBank = detectBankName(msg.body) !== null;
    const hasTransaction =
      TRANSACTION_PATTERNS.debit.test(msg.body) ||
      TRANSACTION_PATTERNS.credit.test(msg.body);
    const hasAmount = TRANSACTION_PATTERNS.amount.test(msg.body);

    return hasBank && hasTransaction && hasAmount;
  });
};

export const categorizeMerchant = (merchant?: string): string => {
  if (!merchant) {
    return 'other';
  }

  const merchantLower = merchant.toLowerCase();

  // Food & Dining
  if (
    /swiggy|zomato|restaurant|cafe|pizza|burger|food|mcdonald|kfc|domino/i.test(
      merchantLower,
    )
  ) {
    return 'food';
  }

  // Transportation
  if (/uber|ola|rapido|metro|bus|fuel|petrol|hp|iocl|bharat/i.test(merchantLower)) {
    return 'transport';
  }

  // Shopping
  if (
    /amazon|flipkart|myntra|ajio|shopping|mall|store|super|market/i.test(
      merchantLower,
    )
  ) {
    return 'shopping';
  }

  // Entertainment
  if (/netflix|prime|hotstar|spotify|movie|cinema|pvr|inox/i.test(merchantLower)) {
    return 'entertainment';
  }

  // Utilities
  if (/electricity|water|gas|bill|recharge|airtel|jio|vi|bsnl/i.test(merchantLower)) {
    return 'utilities';
  }

  // Healthcare
  if (/hospital|clinic|pharmacy|medical|doctor|apollo|fortis/i.test(merchantLower)) {
    return 'healthcare';
  }

  return 'other';
};

export default {
  requestSMSPermission,
  readAllSMS,
  detectBankName,
  parseTransaction,
  filterBankingSMS,
  categorizeMerchant,
};
