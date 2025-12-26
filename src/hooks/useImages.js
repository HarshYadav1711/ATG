/**
 * Custom Hook: useImages
 * 
 * Manages image data fetching, caching, and offline handling
 * 
 * Data Flow (Instagram-style):
 * 1. Load cached images immediately on mount
 * 2. Check network status
 * 3. If online, fetch latest data
 * 4. Compare with cached data
 * 5. Update cache only if data changed
 * 
 * Offline Behavior:
 * - Shows cached feed without errors or loaders
 * - No API calls when offline
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchRecentPhotos } from '../api/flickrApi';
import { getCachedImages, setCachedImages, imagesDiffer } from '../cache/imageCache';
import { isOnline as checkNetworkStatus, subscribeToNetworkStatus } from '../utils/network';

export const useImages = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isOnline, setIsOnlineState] = useState(true);

  /**
   * Loads cached images immediately
   * This ensures instant UI rendering on app launch
   */
  const loadCachedImages = useCallback(async () => {
    try {
      const cached = await getCachedImages();
      if (cached && cached.length > 0) {
        setImages(cached);
      }
    } catch (error) {
      console.error('Error loading cached images:', error);
    }
  }, []);

  /**
   * Fetches fresh images from API and updates cache if data changed
   * Only called when online
   */
  const fetchAndUpdateImages = useCallback(async (isRefreshingCall = false) => {
    try {
      if (isRefreshingCall) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      const freshImages = await fetchRecentPhotos();
      const cachedImages = await getCachedImages();

      // Only update cache if data actually changed
      // This prevents unnecessary cache writes and UI updates
      if (imagesDiffer(cachedImages, freshImages)) {
        await setCachedImages(freshImages);
        setImages(freshImages);
      } else if (!cachedImages || cachedImages.length === 0) {
        // If no cache exists, set images even if comparison fails
        await setCachedImages(freshImages);
        setImages(freshImages);
      }
    } catch (error) {
      console.error('Error fetching images:', error);
      // On error, keep showing cached images (if any)
      // This ensures graceful degradation
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  /**
   * Handles pull-to-refresh (Instagram-style)
   * Only fetches when online
   */
  const handleRefresh = useCallback(async () => {
    const online = await checkNetworkStatus();
    if (online) {
      await fetchAndUpdateImages(true);
    } else {
      // If offline, just stop refreshing without error
      setIsRefreshing(false);
    }
  }, [fetchAndUpdateImages]);

  // Initial load: cache first, then fetch if online
  useEffect(() => {
    let mounted = true;
    let unsubscribe;

    const initialize = async () => {
      try {
        // Step 1: Load cached images immediately for instant UI
        await loadCachedImages();

        // Step 2: Check network and fetch if online
        const online = await checkNetworkStatus();
        if (mounted) {
          setIsOnlineState(online);
        }

        if (online && mounted) {
          await fetchAndUpdateImages();
        } else if (mounted) {
          // Offline: just show cached images, no loading state
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error initializing images:', error);
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    initialize();

    // Subscribe to network changes
    try {
      unsubscribe = subscribeToNetworkStatus((connected) => {
        if (mounted) {
          setIsOnlineState(connected);
          if (connected) {
            // When coming back online, fetch fresh data
            fetchAndUpdateImages();
          }
        }
      });
    } catch (error) {
      console.error('Error setting up network subscription:', error);
    }

    return () => {
      mounted = false;
      if (unsubscribe && typeof unsubscribe === 'function') {
        try {
          unsubscribe();
        } catch (error) {
          console.error('Error unsubscribing from network status:', error);
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty deps - only run on mount

  return {
    images,
    isLoading,
    isRefreshing,
    isOnline,
    handleRefresh,
  };
};

