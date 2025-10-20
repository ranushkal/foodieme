const FoodItem = require('../models/FoodItem');

exports.getAllFoods = async (req, res) => {
  try {
    const foods = await FoodItem.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch food items',
      message: error.message
    });
  }
};

exports.getFoodById = async (req, res) => {
  try {
    const food = await FoodItem.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        error: 'Food item not found'
      });
    }

    res.json({
      success: true,
      data: food
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch food item',
      message: error.message
    });
  }
};

exports.deleteFood = async (req, res) => {
  try {
    const food = await FoodItem.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({
        error: 'Food item not found'
      });
    }

    res.json({
      success: true,
      message: 'Food item deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete food item',
      message: error.message
    });
  }
};
