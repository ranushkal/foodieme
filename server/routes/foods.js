const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');

// GET /api/foods - Get all food items
router.get('/', foodController.getAllFoods);

// GET /api/foods/:id - Get single food item
router.get('/:id', foodController.getFoodById);

// DELETE /api/foods/:id - Delete food item
router.delete('/:id', foodController.deleteFood);

module.exports = router;
