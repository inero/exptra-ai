# EXPTRA-AI Technical Documentation

## Architecture

### Technology Stack
- **Framework**: React Native 0.73.2
- **Language**: TypeScript
- **State Management**: React Context API
- **Navigation**: React Navigation v6
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Local Storage**: AsyncStorage
- **UI Components**: Custom components with React Native Vector Icons

### Project Structure

```
ExptraAI/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   │   ├── LoginScreen.tsx
│   │   ├── SignupScreen.tsx
│   │   ├── InitialSetupScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── TransactionsScreen.tsx
│   │   ├── BillsScreen.tsx
│   │   ├── AccountsScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── SpendSummaryScreen.tsx
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── context/            # React Context providers
│   │   └── AppContext.tsx
│   ├── services/           # Service layer
│   │   ├── authService.ts
│   │   ├── firestoreService.ts
│   │   ├── smsService.ts
│   │   └── storageService.ts
│   ├── utils/              # Utility functions
│   │   └── helpers.ts
│   ├── hooks/              # Custom React hooks
│   ├── constants/          # App constants
│   │   ├── theme.ts
│   │   └── categories.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   └── config/             # App configuration
│       └── firebase.ts
├── android/                # Android native code
├── ios/                    # iOS native code
└── assets/                 # Static assets
```

## Core Features

### 1. Authentication
- Firebase Email/Password authentication
- Auto-login with cached credentials
- Secure password reset

### 2. SMS Parsing
- Read SMS permission handling
- Bank SMS detection using regex patterns
- Transaction extraction (amount, type, account, merchant)
- Category auto-detection

### 3. Transaction Management
- Manual transaction entry
- Auto-synced from SMS
- Category-wise organization
- Account-wise filtering

### 4. Budget Tracking
- Monthly budget setting
- Real-time expense tracking
- Visual speedometer representation
- Budget alerts

### 5. Bill & EMI Management
- Bill creation and tracking
- Reminder system
- Payment history
- Category-wise organization

### 6. Account Management
- Multi-account support
- Balance tracking
- Bank-wise transaction filtering

## Data Models

### User
```typescript
{
  uid: string
  email: string
  nickname?: string
  monthStartDate?: number
  monthlyBudget?: number
  createdAt: Date
}
```

### Transaction
```typescript
{
  id: string
  userId: string
  type: 'income' | 'expense'
  amount: number
  category: string
  account: string
  description: string
  date: Date
  smsId?: string
  isManual: boolean
}
```

### Account
```typescript
{
  id: string
  userId: string
  bankName: string
  accountNumber: string
  accountType: string
  balance: number
  isActive: boolean
}
```

### Bill
```typescript
{
  id: string
  userId: string
  name: string
  category: string
  amount: number
  accountNumber: string
  billingDate: number
  dueDate: number
  reminderDate: number
  isActive: boolean
  history: BillHistory[]
}
```

## Firebase Setup

### Collections Structure

**users/**
- Document ID: User UID
- Fields: email, nickname, monthStartDate, monthlyBudget, createdAt

**settings/**
- Document ID: User UID
- Fields: All user settings

**transactions/**
- Auto-generated Document IDs
- Fields: userId, type, amount, category, account, description, date, etc.

**accounts/**
- Auto-generated Document IDs
- Fields: userId, bankName, accountNumber, accountType, balance, etc.

**bills/**
- Auto-generated Document IDs
- Fields: userId, name, category, amount, billingDate, dueDate, etc.

### Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
    }
  }
}
```

## SMS Parsing Logic

### Supported Banks
- HDFC, ICICI, SBI, Axis, Kotak
- PNB, BOB, Canara, IDBI, Yes Bank
- IndusInd, Paytm, PhonePe, Google Pay, Amazon Pay

### Transaction Detection Patterns
```javascript
debit: /debited|debit|withdrawn|paid|spent|purchase/i
credit: /credited|credit|received|deposited/i
amount: /(?:rs\.?|inr)\s*(\d+(?:,\d+)*(?:\.\d{2})?)/i
accountNumber: /a\/c\s*(?:no\.?|number)?\s*[x*]*(\d{4})/i
```

### Auto-Categorization
- Food & Dining: Swiggy, Zomato, restaurants
- Transportation: Uber, Ola, fuel stations
- Shopping: Amazon, Flipkart, retail stores
- Entertainment: Netflix, Prime, movie theaters
- Utilities: Electricity, water, mobile recharges
- Healthcare: Hospitals, pharmacies

## Performance Optimizations

1. **Data Caching**: AsyncStorage for offline access
2. **Lazy Loading**: Paginated transaction lists
3. **Optimistic Updates**: Immediate UI updates
4. **Debounced SMS Reading**: Prevent multiple reads

## Security Features

1. **PIN Lock**: Optional 4-digit PIN protection
2. **Hidden Balance**: Toggle to hide sensitive information
3. **Secure Storage**: Encrypted local storage
4. **Firebase Security Rules**: User-specific data access

## Testing

### Unit Tests
- Service layer functions
- Utility functions
- SMS parsing logic

### Integration Tests
- Firebase operations
- Navigation flow
- State management

### E2E Tests
- Complete user flows
- Transaction creation
- Bill management

## Deployment

### Android APK Build

1. **Generate Signing Key**:
```bash
keytool -genkeypair -v -storetype PKCS12 -keystore exptra-release-key.keystore -alias exptra-key -keyalg RSA -keysize 2048 -validity 10000
```

2. **Build Release APK**:
```bash
cd android
./gradlew assembleRelease
```

3. **Extract APK**:
```bash
cp android/app/build/outputs/apk/release/app-release.apk ./ExptraAI.apk
```

### Environment Variables
Create `.env` file:
```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_auth_domain
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

## Future Enhancements

1. **AI Insights**: Machine learning for spending predictions
2. **Multi-currency**: Support for multiple currencies
3. **Export**: PDF/Excel export functionality
4. **Voice Commands**: Voice-based transaction entry
5. **Widgets**: Home screen widgets for quick view
6. **Wear OS**: Smartwatch integration
7. **Investment Tracking**: Stock and mutual fund tracking
8. **Family Sharing**: Shared expense tracking

## Troubleshooting

### Common Issues

**SMS Permission Denied**:
- Ensure permission is granted in app settings
- Check Android version compatibility (6.0+)

**Firebase Connection Failed**:
- Verify google-services.json is placed correctly
- Check internet connectivity

**Build Errors**:
- Clean build: `cd android && ./gradlew clean`
- Clear cache: `npm start -- --reset-cache`

## API Reference

### AuthService
- `signUpWithEmail(email, password)`
- `signInWithEmail(email, password)`
- `signOut()`
- `resetPassword(email)`

### FirestoreService
- `createUserProfile(uid, userData)`
- `addTransaction(transaction)`
- `getTransactions(userId, startDate, endDate)`
- `addAccount(account)`
- `addBill(bill)`

### SMSService
- `requestSMSPermission()`
- `readAllSMS()`
- `parseTransaction(sms)`
- `filterBankingSMS(messages)`

### StorageService
- `storeData(key, value)`
- `getData(key)`
- `clearAll()`

## Contributing

1. Fork the repository
2. Create feature branch
3. Follow code style guidelines
4. Write tests for new features
5. Submit pull request

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: [Repository Issues]
- Email: support@exptra-ai.com
- Documentation: [Wiki]

---

**Version**: 1.0.0  
**Last Updated**: November 2025  
**Authors**: Development Team
