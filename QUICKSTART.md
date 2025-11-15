# QUICK START GUIDE - EXPTRA-AI

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (2 minutes)

```bash
cd ExptraAI
npm install
```

### Step 2: Setup Firebase (2 minutes)

1. Go to https://console.firebase.google.com/
2. Create new project "Exptra-AI"
3. Add Android app:
   - Package name: `com.exptraai`
   - Download `google-services.json`
   - Place in `android/app/` folder
4. Enable Email/Password authentication
5. Create Firestore database

### Step 3: Run the App (1 minute)

```bash
# Start Metro bundler
npm start

# In a new terminal, run on Android
npm run android
```

That's it! The app should now be running on your Android device/emulator.

## 📱 First Use

1. **Sign Up**: Create an account with email/password
2. **Setup**: Enter nickname, budget, month start date
3. **Grant Permission**: Allow SMS reading (optional)
4. **Start Tracking**: Add transactions or let the app read from SMS

## 🔧 Common Commands

```bash
# Development
npm start                 # Start Metro bundler
npm run android          # Run on Android
npm run lint             # Check code quality

# Building
npm run build:android    # Build release APK
npm run extract:apk      # Extract APK to root folder

# Troubleshooting
npm start -- --reset-cache    # Clear Metro cache
cd android && ./gradlew clean # Clean Android build
```

## ❗ Troubleshooting Quick Fixes

**Metro bundler issues:**
```bash
npm start -- --reset-cache
```

**Android build issues:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

**SDK location not found:**
Create `android/local.properties`:
```
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```

## 📚 Need More Help?

- **Installation Issues**: See `INSTALLATION.md`
- **Technical Details**: See `TECHNICAL_DOCS.md`
- **User Guide**: See `USER_GUIDE.md`
- **Project Overview**: See `PROJECT_SUMMARY.md`

## ✅ What Works Now

- ✅ Login/Signup with Firebase
- ✅ Dashboard with budget visualization
- ✅ Transaction listing
- ✅ Bills management
- ✅ Accounts management
- ✅ Settings
- ✅ SMS parsing logic
- ✅ Offline support

## 🚧 What Needs Completion

- ⚠️ Add Transaction form
- ⚠️ Add Bill form
- ⚠️ Add Account form
- ⚠️ PIN Lock screen
- ⚠️ Spend Summary analytics

## 🎯 Next Steps

1. Complete the placeholder forms
2. Test with real banking SMS
3. Add custom logo/icons
4. Build release APK
5. Test on multiple devices

---

**Ready to build something amazing? Let's go! 🚀**
