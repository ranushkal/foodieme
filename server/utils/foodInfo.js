const OpenAI = require('openai');

/**
 * Get comprehensive food information using OpenAI
 * @param {string} foodName - Name of the food item
 * @returns {Promise<Object>} Food information object
 */
exports.getFoodInformation = async (foodName) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    // If OpenAI API is not configured, return basic information
    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      console.log('OpenAI API not configured, using basic food info');
      return getBasicFoodInfo(foodName);
    }

    const openai = new OpenAI({
      apiKey: apiKey
    });

    const prompt = `For the food item "${foodName}", provide the following information in JSON format:
{
  "description": "A concise description under 100 characters with main ingredients and origin",
  "ingredients": "List of main ingredients (comma separated)",
  "origin": "Country or region of origin",
  "interestingFacts": "One interesting fact about this food",
  "allergies": ["List", "of", "common", "allergens", "like dairy, nuts, gluten, etc"]
}

Keep the description under 100 characters. Be specific and accurate.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a food expert providing accurate information about dishes from around the world."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 300
    });

    const response = completion.choices[0].message.content;
    const foodInfo = JSON.parse(response);

    // Ensure description is under 100 characters
    if (foodInfo.description.length > 100) {
      foodInfo.description = foodInfo.description.substring(0, 97) + '...';
    }

    return foodInfo;

  } catch (error) {
    console.error('Food info error:', error.message);
    return getBasicFoodInfo(foodName);
  }
};

/**
 * Generate basic food information when API is not available
 * @param {string} foodName - Name of the food item
 * @returns {Object} Basic food information object
 */
function getBasicFoodInfo(foodName) {
  // Common allergens to include
  const commonAllergies = ['dairy', 'gluten', 'eggs', 'soy'];

  // Generate a basic description
  const description = `${foodName} - A delicious dish. Check ingredients for details.`;

  return {
    description: description.substring(0, 100),
    ingredients: 'Various ingredients - please check with restaurant',
    origin: 'Origin varies by region',
    interestingFacts: `${foodName} is enjoyed by people around the world`,
    allergies: commonAllergies
  };
}
