const axios = require('axios');

/**
 * Search for food images using Google Custom Search API
 * @param {string} foodName - Name of the food item
 * @returns {Promise<Array>} Array of image objects with url and source
 */
exports.searchGoogleImages = async (foodName) => {
  try {
    const apiKey = process.env.GOOGLE_API_KEY;
    const cseId = process.env.GOOGLE_CSE_ID;

    // If API keys are not configured, return placeholder images
    if (!apiKey || !cseId || apiKey === 'your_google_api_key_here') {
      console.log('Google API not configured, using placeholder images');
      return getPlaceholderImages(foodName);
    }

    const searchQuery = encodeURIComponent(`${foodName} food dish`);
    const url = `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${cseId}&q=${searchQuery}&searchType=image&num=5`;

    const response = await axios.get(url);

    if (response.data.items && response.data.items.length > 0) {
      return response.data.items.map(item => ({
        url: item.link,
        source: item.image.contextLink || item.displayLink
      }));
    }

    return getPlaceholderImages(foodName);

  } catch (error) {
    console.error('Image search error:', error.message);
    return getPlaceholderImages(foodName);
  }
};

/**
 * Generate placeholder images when API is not available
 * @param {string} foodName - Name of the food item
 * @returns {Array} Array of placeholder image objects
 */
function getPlaceholderImages(foodName) {
  const encodedName = encodeURIComponent(foodName);
  return [
    {
      url: `https://via.placeholder.com/400x300/FF6B6B/FFFFFF?text=${encodedName}`,
      source: 'placeholder'
    },
    {
      url: `https://via.placeholder.com/400x300/4ECDC4/FFFFFF?text=${encodedName}`,
      source: 'placeholder'
    },
    {
      url: `https://via.placeholder.com/400x300/45B7D1/FFFFFF?text=${encodedName}`,
      source: 'placeholder'
    }
  ];
}
