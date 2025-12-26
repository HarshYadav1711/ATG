# Setup & Run Instructions

## Prerequisites

1. **Node.js** (v14 or higher)
   - Download from [nodejs.org](https://nodejs.org/)

2. **Expo CLI** (optional, but recommended)
   ```bash
   npm install -g expo-cli
   ```

3. **For Mobile Testing:**
   - **iOS**: Xcode (Mac only) or Expo Go app on iPhone
   - **Android**: Android Studio with emulator or Expo Go app on Android device

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the App

### Option 1: Start Development Server (Recommended)
```bash
npm start
```

This will:
- Start the Expo development server
- Open a QR code in your terminal/browser
- Show options to run on iOS (i), Android (a), or Web (w)

### Option 2: Run on Specific Platform

**iOS Simulator (Mac only):**
```bash
npm run ios
```

**Android Emulator:**
```bash
npm run android
```

**Web Browser:**
```bash
npm run web
```

## Testing on Physical Device

1. Install **Expo Go** app on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Run `npm start` and scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## Troubleshooting

- **Port already in use**: Change port with `expo start --port 8082`
- **Metro bundler issues**: Clear cache with `expo start -c`
- **Module not found**: Delete `node_modules` and run `npm install` again

