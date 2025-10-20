const Tesseract = require('tesseract.js');
const FoodItem = require('../models/FoodItem');
const { searchGoogleImages } = require('../utils/imageSearch');
const { getFoodInformation } = require('../utils/foodInfo');
const fs = require('fs');

exports.scanMenu = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    const imagePath = req.file.path;
    console.log('Processing image:', imagePath);

    // Step 1: Perform OCR on the uploaded menu image
    const { data: { text } } = await Tesseract.recognize(imagePath, 'eng', {
      logger: info => console.log(info)
    });

    console.log('OCR Text extracted:', text);

    // Step 2: Extract food names from the text
    const foodNames = extractFoodNames(text);
    console.log('Extracted food names:', foodNames);

    if (foodNames.length === 0) {
      return res.status(404).json({
        error: 'No food items detected',
        message: 'Could not identify any food items from the menu'
      });
    }

    // Step 3: Process each food item
    const foodItems = [];
    for (const foodName of foodNames) {
      try {
        // Get food information (ingredients, origin, allergies, etc.)
        const foodInfo = await getFoodInformation(foodName);

        // Search for images
        const images = await searchGoogleImages(foodName);

        // Create food item
        const foodItem = new FoodItem({
          name: foodName,
          description: foodInfo.description,
          ingredients: foodInfo.ingredients,
          origin: foodInfo.origin,
          interestingFacts: foodInfo.interestingFacts,
          allergies: foodInfo.allergies,
          images: images.slice(0, 3), // Limit to 3 images per item
          scannedFrom: req.file.filename
        });

        await foodItem.save();
        foodItems.push(foodItem);
      } catch (error) {
        console.error(`Error processing ${foodName}:`, error.message);
        // Continue with other items even if one fails
      }
    }

    // Clean up uploaded file
    fs.unlink(imagePath, (err) => {
      if (err) console.error('Error deleting file:', err);
    });

    res.json({
      success: true,
      message: `Found ${foodItems.length} food items`,
      data: foodItems
    });

  } catch (error) {
    console.error('Scan error:', error);
    res.status(500).json({
      error: 'Failed to scan menu',
      message: error.message
    });
  }
};

// Helper function to extract food names from OCR text
function extractFoodNames(text) {
  // Split text into lines
  const lines = text.split('\n').filter(line => line.trim().length > 0);

  const foodNames = [];
  const skipWords = ['menu', 'price', 'description', 'ingredients', 'appetizers',
                     'entrees', 'desserts', 'beverages', 'drinks', 'sides',
                     'main course', 'starters', 'specials', 'chef', 'restaurant'];

  for (let line of lines) {
    // Clean the line
    line = line.trim();

    // Remove price patterns (e.g., $12.99, 12.99, €12,99)
    line = line.replace(/[$€£¥₹]\s*\d+([.,]\d{2})?/g, '');
    line = line.replace(/\d+([.,]\d{2})?\s*[$€£¥₹]/g, '');

    // Remove standalone numbers and prices
    line = line.replace(/^\d+([.,]\d{2})?\s*/, '');
    line = line.replace(/\s+\d+([.,]\d{2})?$/, '');

    line = line.trim();

    // Skip if too short or too long
    if (line.length < 3 || line.length > 60) continue;

    // Skip if it's a common header/section word
    const lowerLine = line.toLowerCase();
    if (skipWords.some(word => lowerLine === word || lowerLine.includes(word))) continue;

    // Skip if it's mostly numbers or special characters
    if (!/[a-zA-Z]{3,}/.test(line)) continue;

    // Clean up any remaining special characters at start/end
    line = line.replace(/^[^\w\s]+|[^\w\s]+$/g, '').trim();

    if (line.length >= 3) {
      foodNames.push(line);
    }
  }

  // Remove duplicates
  return [...new Set(foodNames)];
}
