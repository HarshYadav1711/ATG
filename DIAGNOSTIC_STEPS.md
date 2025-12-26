# Diagnostic Steps for "Failed to download remote update" Error

## Step 1: Test with Minimal App

I've created a minimal test app (`App.test.js`). Let's verify if the basic connection works:

1. **Backup current app:**
   ```powershell
   Move-Item App.js App.original.js
   Move-Item App.test.js App.js
   ```

2. **Start Expo:**
   ```powershell
   npx expo start --clear
   ```

3. **Try scanning the QR code** - If this works, the issue is in our code. If it doesn't, it's a network/Expo Go issue.

4. **Restore original app:**
   ```powershell
   Move-Item App.js App.test.js
   Move-Item App.original.js App.js
   ```

## Step 2: Check Terminal Output

When you run `npx expo start`, look for:
- ✅ "Metro waiting on exp://..." - Server is running
- ❌ Red error messages - Code/build errors
- ❌ "Unable to resolve module" - Missing dependencies

## Step 3: Try Different Connection Methods

### Option A: Tunnel Mode
```powershell
npx expo start --tunnel --clear
```
Works even if phone and computer are on different networks.

### Option B: LAN Mode  
```powershell
npx expo start --lan --clear
```
Requires same Wi-Fi network.

### Option C: Localhost Mode
```powershell
npx expo start --localhost --clear
```
Only works on emulator/simulator.

## Step 4: Check Your Network

1. **Same Wi-Fi**: Phone and computer must be on same network (unless using tunnel)
2. **Firewall**: Windows Firewall might be blocking port 8081/8082
3. **VPN**: Disable VPN on both devices
4. **Corporate Network**: Some networks block peer-to-peer connections

## Step 5: Clear Everything

```powershell
# Stop all Expo/Node processes
Get-Process node | Stop-Process -Force

# Clear caches
Remove-Item -Recurse -Force .expo -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue

# Restart
npx expo start --clear
```

## Step 6: Check Expo Go App

1. **Update Expo Go**: Make sure you have the latest version
2. **Clear Expo Go cache**: Settings > Clear cache
3. **Restart Expo Go**: Force close and reopen
4. **Try manual connection**: In Expo Go, try entering the URL manually

## Step 7: Alternative - Use Development Build

If Expo Go continues to fail, create a development build:

```powershell
npx expo install expo-dev-client
npx expo run:android  # or run:ios
```

This creates a custom build with your native dependencies.

## Common Causes

1. **Code errors** preventing bundle from building
2. **Network connectivity** issues
3. **Firewall** blocking connections
4. **Expo Go version** incompatibility
5. **Native module** initialization errors

## What to Check Next

After trying the minimal app test, let me know:
- ✅ Does the minimal test app load?
- ❌ What error messages appear in the terminal?
- ❌ What happens when you scan the QR code?

