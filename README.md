# Flickr Feed App

A production-quality React Native app that displays recent images from Flickr with intelligent caching and offline support.

## Features

- **Instant Loading**: Cached images load immediately on app launch
- **Offline Support**: Gracefully handles offline mode without errors
- **Smart Caching**: Only updates cache when API data actually changes
- **Instagram-style Refresh**: Pull-to-refresh functionality
- **Network Awareness**: Automatically detects network status changes

## Architecture

```
src/
├── api/          # API service layer
├── cache/        # AsyncStorage caching utilities
├── hooks/        # Custom React hooks
├── screens/      # Screen components
├── components/   # Reusable UI components
├── navigation/   # Navigation setup
└── utils/        # Utility functions
```

## Prerequisites

- Node.js (v14 or higher)
- For mobile testing: Expo Go app on your device, or iOS Simulator/Android Emulator

## Installation

```bash
npm install
```

## Running the App

### Quick Start
```bash
npm start
```

This starts the Expo development server. Then:
- Press `i` to open iOS simulator (Mac only)
- Press `a` to open Android emulator
- Press `w` to open in web browser
- Scan QR code with Expo Go app on your phone

### Web Browser (Recommended for Testing)
```bash
npm run web
```

The app works fully in web browsers with:
- Image caching using localStorage (AsyncStorage)
- Network status detection
- Drawer navigation
- Pull-to-refresh functionality

### Platform-Specific Commands

**iOS Simulator:**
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

### Testing on Physical Device

1. Install [Expo Go](https://expo.dev/client) on your phone
2. Run `npm start` and scan the QR code
3. The app will load on your device

For detailed setup instructions, see [SETUP.md](./SETUP.md)

## Key Engineering Decisions

1. **No Redux**: Simple state management using React hooks
2. **Separation of Concerns**: Clear boundaries between API, cache, and UI
3. **Offline-First**: Cached data shown immediately, API calls only when online
4. **Performance**: FlatList optimizations for smooth scrolling
5. **Error Handling**: Graceful degradation without breaking the UI

