# Troubleshooting Expo Go Connection Issues

## "Failed to download remote update" Error

This error means Expo Go can't connect to your development server. Try these solutions:

### Solution 1: Use Tunnel Mode (Recommended)
```bash
npx expo start --tunnel --clear
```

Tunnel mode uses Expo's servers to relay the connection, which works even if your phone and computer are on different networks.

### Solution 2: Check Network Connection
1. Ensure your phone and computer are on the **same Wi-Fi network**
2. Disable VPN on either device if active
3. Check firewall settings - allow port 8081 (or the port Expo is using)

### Solution 3: Use LAN Connection
```bash
npx expo start --lan --clear
```

### Solution 4: Manual IP Address
1. Find your computer's local IP address:
   - Windows: `ipconfig` (look for IPv4 Address)
   - Mac/Linux: `ifconfig` or `ip addr`
2. In Expo Go, manually enter: `exp://YOUR_IP:8081`

### Solution 5: Clear All Caches
```bash
# Clear Expo cache
npx expo start --clear

# Clear Metro bundler cache
npx react-native start --reset-cache

# Clear node modules and reinstall
rm -rf node_modules
npm install
```

### Solution 6: Check for Code Errors
If the bundle fails to build, check the terminal for:
- Syntax errors
- Missing imports
- Runtime errors

### Solution 7: Restart Everything
1. Close Expo Go app completely
2. Stop the Expo server (Ctrl+C)
3. Restart: `npx expo start --tunnel --clear`
4. Reopen Expo Go and scan QR code

### Solution 8: Use Development Build Instead
If Expo Go continues to have issues, consider creating a development build:
```bash
npx expo install expo-dev-client
npx expo run:android  # or run:ios
```

## Common Issues

- **Port already in use**: Change port with `--port 8082`
- **Metro bundler crashes**: Check for syntax errors in your code
- **Slow connection**: Use tunnel mode or ensure good Wi-Fi
- **Firewall blocking**: Allow Expo/Metro through Windows Firewall

