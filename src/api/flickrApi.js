/**
 * Flickr API Service
 * Handles fetching recent photos from Flickr API
 */

const FLICKR_API_URL =
  'https://api.flickr.com/services/rest/?method=flickr.photos.getRecent&per_page=20&page=1&api_key=6f102c62f41998d151e5a1b48713cf13&format=json&nojsoncallback=1&extras=url_s';

/**
 * Fetches recent photos from Flickr API
 * @returns {Promise<Array>} Array of photo objects with url_s property
 */
export const fetchRecentPhotos = async () => {
  try {
    const response = await fetch(FLICKR_API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Handle Flickr API response structure
    if (data.stat === 'ok' && data.photos && data.photos.photo) {
      // Filter out photos without url_s (small square image)
      return data.photos.photo.filter(photo => photo.url_s);
    }
    
    throw new Error('Invalid API response structure');
  } catch (error) {
    console.error('Error fetching Flickr photos:', error);
    throw error;
  }
};

