import React from 'react';
import FoodCard from './FoodCard';

function FoodGrid({ items }) {
  return (
    <div className="food-grid">
      {items.map((item) => (
        <FoodCard key={item._id} item={item} />
      ))}
    </div>
  );
}

export default FoodGrid;
