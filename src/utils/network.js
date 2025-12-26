/**
 * Network Utility
 * Handles network status detection using NetInfo
 * Works on iOS, Android, and Web
 */

import NetInfo from '@react-native-community/netinfo';
import { Platform } from 'react-native';

/**
 * Checks if device is currently online
 * @returns {Promise<boolean>} True if online, false if offline
 */
export const isOnline = async () => {
  try {
    // On web, use navigator.onLine as fallback
    if (Platform.OS === 'web') {
      if (typeof navigator !== 'undefined' && 'onLine' in navigator) {
        // Check both NetInfo and navigator.onLine for web
        const state = await NetInfo.fetch();
        return (state.isConnected === true && 
                (state.isInternetReachable === true || state.isInternetReachable === null)) ||
               navigator.onLine;
      }
    }
    
    const state = await NetInfo.fetch();
    // Handle both isInternetReachable (can be null) and isConnected
    return state.isConnected === true && 
           (state.isInternetReachable === true || state.isInternetReachable === null);
  } catch (error) {
    console.error('Error checking network status:', error);
    // Default to online on web, offline on mobile to prevent failed API calls
    return Platform.OS === 'web';
  }
};

/**
 * Subscribes to network status changes
 * @param {Function} callback - Function called with (isConnected) when status changes
 * @returns {Function} Unsubscribe function
 */
export const subscribeToNetworkStatus = (callback) => {
  try {
    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      const isConnected = state.isConnected === true && 
                         (state.isInternetReachable === true || state.isInternetReachable === null);
      callback(isConnected);
    });

    // On web, also listen to browser online/offline events
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const handleOnline = () => callback(true);
      const handleOffline = () => callback(false);
      
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);

      return () => {
        unsubscribeNetInfo();
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      };
    }

    return unsubscribeNetInfo;
  } catch (error) {
    console.error('Error subscribing to network status:', error);
    // Return a no-op unsubscribe function
    return () => {};
  }
};

