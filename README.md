# EXPTRA-AI - Expense Tracker with AI

An intelligent expense tracking mobile application built with React Native that automatically reads and categorizes banking SMS messages to track income and expenses.

## Features

- 🔐 Firebase Authentication (Login/Signup)
- 📱 Automatic SMS Reading & Parsing
- 💰 Monthly Budget Tracking
- 📊 Visual Dashboard with Speedometer
- 🏦 Multi-Account Management
- 📝 Bill & EMI Tracking with Reminders
- 📈 Category-wise Expense Analysis
- 🔒 PIN Lock Security
- ☁️ Google Drive Backup
- 🎨 Modern UI with Animations

## Prerequisites

- Node.js >= 18
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development - macOS only)
- Firebase Account

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ExptraAI
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS dependencies (macOS only):
```bash
cd ios && pod install && cd ..
```

4. Configure Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Add Android/iOS apps to your Firebase project
   - Download `google-services.json` (Android) and place it in `android/app/`
   - Download `GoogleService-Info.plist` (iOS) and place it in `ios/`

## Running the App

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Start Metro Bundler
```bash
npm start
```

## Building APK

### Debug APK
```bash
cd android
./gradlew assembleDebug
```

### Release APK
1. Generate signing key:
```bash
keytool -genkeypair -v -storetype PKCS12 -keystore exptra-release-key.keystore -alias exptra-key -keyalg RSA -keysize 2048 -validity 10000
```

2. Build release APK:
```bash
npm run build:android
```

3. Extract APK:
```bash
npm run extract:apk
```

The APK will be available at: `./ExptraAI.apk`

## Project Structure

```
ExptraAI/
├── src/
│   ├── components/        # Reusable components
│   ├── screens/          # Screen components
│   ├── navigation/       # Navigation setup
│   ├── context/          # React Context providers
│   ├── services/         # Firebase & SMS services
│   ├── utils/            # Utility functions
│   ├── hooks/            # Custom React hooks
│   ├── constants/        # Constants & configs
│   └── types/            # TypeScript types
├── android/              # Android native code
├── ios/                  # iOS native code
├── assets/              # Images, fonts, icons
└── __tests__/           # Test files
```

## Permissions

The app requires the following permissions:

- **READ_SMS**: To read banking transaction messages
- **RECEIVE_SMS**: To receive new SMS messages
- **INTERNET**: For Firebase authentication and data sync
- **ACCESS_NETWORK_STATE**: To check network connectivity

## Firebase Configuration

Update the Firebase configuration in `src/config/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD6CQ7RC6CPWnf75TTxkSwFH6QAOyaNNe4",
  authDomain: "fir-auth-aaa2e.firebaseapp.com",
  projectId: "fir-auth-aaa2e",
  storageBucket: "fir-auth-aaa2e.appspot.com",
  messagingSenderId: "904217172879",
  appId: "1:904217172879:web:b39b700ac2266d642d89fa"
};
```

## Screens

1. **Login/Signup** - Firebase authentication
2. **Initial Setup** - Capture user preferences (nickname, budget, month start date)
3. **Dashboard** - Overview with speedometer, transactions, bank balance
4. **Transactions** - Income and expense list with categories
5. **Bills & EMI** - Manage recurring payments
6. **Accounts** - Bank account management
7. **Settings** - App preferences, PIN lock, backup
8. **Spend Summary** - Detailed analytics and insights

## SMS Parsing

The app automatically detects and parses banking SMS using regex patterns for:
- Transaction amount
- Account number
- Bank name
- Transaction type (debit/credit)
- Merchant/category information

## Data Storage

- **Local**: AsyncStorage for caching and offline access
- **Cloud**: Firebase Firestore for data sync across devices
- **Backup**: Optional Google Drive integration

## Security

- Firebase Authentication
- Optional 4-digit PIN lock
- Hidden balance display option
- Secure SMS parsing without storing raw messages

## Testing

```bash
npm test
```

## Troubleshooting

### Android Build Issues
- Clean build: `cd android && ./gradlew clean`
- Rebuild: `cd android && ./gradlew assembleDebug`

### Metro Bundler Issues
- Clear cache: `npm start -- --reset-cache`

### Permission Issues
- Ensure all permissions are granted in device settings
- For Android 13+, additional runtime permission handling is implemented

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions, please create an issue in the repository.

## Roadmap

- [ ] AI-powered spending insights
- [ ] Predictive budget analysis
- [ ] Multi-currency support
- [ ] Export to Excel/PDF
- [ ] Voice commands
- [ ] Widget support

---

Built with ❤️ using React Native & Firebase
