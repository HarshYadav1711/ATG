/**
 * Image Cache Service
 * Handles caching and retrieving image URLs using AsyncStorage
 * 
 * Caching Strategy:
 * - Store image data as JSON string in AsyncStorage
 * - Cache key: 'flickr_images_cache'
 * - Only update cache if new data differs from cached data
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY = 'flickr_images_cache';

/**
 * Retrieves cached images from AsyncStorage
 * @returns {Promise<Array|null>} Cached image array or null if no cache exists
 */
export const getCachedImages = async () => {
  try {
    const cachedData = await AsyncStorage.getItem(CACHE_KEY);
    if (cachedData) {
      return JSON.parse(cachedData);
    }
    return null;
  } catch (error) {
    console.error('Error reading cache:', error);
    return null;
  }
};

/**
 * Saves images to AsyncStorage cache
 * @param {Array} images - Array of image objects to cache
 * @returns {Promise<void>}
 */
export const setCachedImages = async (images) => {
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(images));
  } catch (error) {
    console.error('Error writing cache:', error);
  }
};

/**
 * Compares two image arrays to check if they differ
 * Uses a simple comparison based on photo IDs and URLs
 * @param {Array} cachedImages - Previously cached images
 * @param {Array} newImages - New images from API
 * @returns {boolean} True if images differ, false if identical
 */
export const imagesDiffer = (cachedImages, newImages) => {
  if (!cachedImages || !newImages) {
    return true;
  }
  
  if (cachedImages.length !== newImages.length) {
    return true;
  }
  
  // Compare each image by ID and URL
  for (let i = 0; i < cachedImages.length; i++) {
    const cached = cachedImages[i];
    const fresh = newImages[i];
    
    if (
      cached.id !== fresh.id ||
      cached.url_s !== fresh.url_s
    ) {
      return true;
    }
  }
  
  return false;
};

