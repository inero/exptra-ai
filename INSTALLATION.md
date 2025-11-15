# Installation Guide - EXPTRA-AI

## Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **Java Development Kit (JDK)** version 11 or higher
   - Download from: https://adoptium.net/
   - Set JAVA_HOME environment variable

4. **Android Studio** (for Android development)
   - Download from: https://developer.android.com/studio
   - Install Android SDK (API level 34)
   - Install Android SDK Build-Tools
   - Set ANDROID_HOME environment variable

5. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

## Step 1: Project Setup

### Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd ExptraAI

# Or extract the downloaded ZIP file and navigate to the folder
cd ExptraAI
```

### Install Dependencies

```bash
npm install
```

This will install all required npm packages listed in `package.json`.

## Step 2: Firebase Configuration

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "Exptra-AI" (or your preferred name)
4. Follow the setup wizard

### 2.2 Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Enable "Email/Password" provider
4. Click "Save"

### 2.3 Create Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in production mode"
4. Select a location (closest to your users)
5. Click "Enable"

### 2.4 Set Firestore Security Rules

Go to "Rules" tab and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /settings/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /transactions/{transactionId} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
    }
    match /accounts/{accountId} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
    }
    match /bills/{billId} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
    }
  }
}
```

### 2.5 Add Android App to Firebase

1. In Firebase Console, click the Android icon
2. Enter package name: `com.exptraai`
3. Enter app nickname: "Exptra-AI Android"
4. (Optional) Enter SHA-1 certificate fingerprint
5. Click "Register app"
6. Download `google-services.json`
7. Place the file in `android/app/` directory

### 2.6 Add iOS App to Firebase (Optional - for iOS)

1. Click the iOS icon in Firebase Console
2. Enter bundle ID: `com.exptraai`
3. Download `GoogleService-Info.plist`
4. Place in `ios/` directory

## Step 3: Android Setup

### 3.1 Configure Android SDK

1. Open Android Studio
2. Go to: Tools → SDK Manager
3. Ensure the following are installed:
   - Android SDK Platform 34
   - Android SDK Build-Tools 34.0.0
   - Android Emulator
   - Intel x86 Emulator Accelerator (HAXM)

### 3.2 Set Environment Variables

**Windows:**
```bash
# Add to System Environment Variables
ANDROID_HOME = C:\Users\YourUsername\AppData\Local\Android\Sdk
JAVA_HOME = C:\Program Files\Java\jdk-11

# Add to Path
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\tools
%JAVA_HOME%\bin
```

**macOS/Linux:**
```bash
# Add to ~/.bash_profile or ~/.zshrc
export ANDROID_HOME=$HOME/Library/Android/sdk
export JAVA_HOME=/Library/Java/JavaVirtualMachines/jdk-11.jdk/Contents/Home
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$JAVA_HOME/bin
```

### 3.3 Create or Connect Android Device

**Option A: Physical Device**
1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect device via USB
4. Verify: `adb devices`

**Option B: Emulator**
1. Open Android Studio
2. Go to: Tools → AVD Manager
3. Click "Create Virtual Device"
4. Choose a device (e.g., Pixel 5)
5. Download and select a system image (API 34)
6. Click "Finish"
7. Start the emulator

## Step 4: Run the Application

### 4.1 Start Metro Bundler

Open a terminal and run:

```bash
npm start
```

Keep this terminal running.

### 4.2 Run on Android

Open a new terminal and run:

```bash
npm run android
```

This will:
- Build the Android app
- Install it on your device/emulator
- Start the app

## Step 5: Granting Permissions

When the app launches for the first time:

1. You'll see the Login/Signup screen
2. Create an account or login
3. Complete the initial setup
4. When prompted, grant SMS read permissions
   - This is required for automatic transaction detection
   - You can deny and manually add transactions instead

## Step 6: Building Release APK

### 6.1 Generate Signing Key (First Time Only)

```bash
keytool -genkeypair -v -storetype PKCS12 -keystore exptra-release-key.keystore -alias exptra-key -keyalg RSA -keysize 2048 -validity 10000
```

Enter the required information when prompted and remember the password.

### 6.2 Build Release APK

```bash
npm run build:android
```

### 6.3 Extract APK

```bash
npm run extract:apk
```

The APK will be available at: `./ExptraAI.apk`

You can now install this APK on any Android device.

## Troubleshooting

### Issue: "SDK location not found"

**Solution:**
Create `android/local.properties` file:
```properties
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```

### Issue: "Unable to load script"

**Solution:**
```bash
npm start -- --reset-cache
```

### Issue: "Build failed" or Gradle errors

**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Issue: Metro bundler port conflict

**Solution:**
```bash
npx react-native start --port 8082
```

### Issue: "Command failed: gradlew.bat"

**Solution:**
Ensure Java JDK is properly installed and JAVA_HOME is set correctly.

### Issue: Firebase connection error

**Solution:**
1. Verify `google-services.json` is in `android/app/`
2. Check internet connection
3. Verify Firebase project settings

### Issue: SMS permissions not working

**Solution:**
1. Go to device Settings → Apps → Exptra-AI → Permissions
2. Manually grant SMS permission
3. Restart the app

## Testing the Installation

1. **Authentication Test:**
   - Sign up with email/password
   - Logout and login again
   - Verify auto-login works

2. **SMS Reading Test:**
   - Grant SMS permission
   - Check if banking SMS are detected
   - Verify transactions are created

3. **Data Sync Test:**
   - Add a manual transaction
   - Logout and login
   - Verify data persists

4. **Offline Test:**
   - Turn off internet
   - Add transactions (should work)
   - Turn on internet (should sync)

## Next Steps

After successful installation:

1. Complete the initial setup
2. Add your accounts
3. Set up monthly budget
4. Add bills and EMIs
5. Grant SMS permissions for auto-tracking
6. Explore all features

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review logs: `npx react-native log-android`
3. Check Firebase Console for errors
4. Review TECHNICAL_DOCS.md for detailed information

## System Requirements

### Minimum Requirements
- **OS**: Android 6.0 (API 23) or higher
- **RAM**: 2GB
- **Storage**: 100MB free space
- **Internet**: Required for initial setup and sync

### Recommended Requirements
- **OS**: Android 10 or higher
- **RAM**: 4GB
- **Storage**: 500MB free space
- **Internet**: WiFi or 4G for best experience

---

**Installation Guide Version**: 1.0.0  
**Last Updated**: November 2025
