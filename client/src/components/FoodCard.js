import React, { useState } from 'react';

function FoodCard({ item }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const handleNextImage = () => {
    if (item.images && item.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % item.images.length);
      setImageError(false);
    }
  };

  const handlePrevImage = () => {
    if (item.images && item.images.length > 0) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? item.images.length - 1 : prev - 1
      );
      setImageError(false);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const currentImage = item.images && item.images.length > 0
    ? item.images[currentImageIndex]
    : null;

  return (
    <div className="food-card">
      <div className="food-image-container">
        {currentImage && !imageError ? (
          <>
            <img
              src={currentImage.url}
              alt={item.name}
              className="food-image"
              onError={handleImageError}
            />
            {item.images.length > 1 && (
              <div className="image-controls">
                <button
                  onClick={handlePrevImage}
                  className="image-nav-btn"
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <span className="image-counter">
                  {currentImageIndex + 1} / {item.images.length}
                </span>
                <button
                  onClick={handleNextImage}
                  className="image-nav-btn"
                  aria-label="Next image"
                >
                  ›
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="food-image-placeholder">
            <span className="placeholder-icon">🍽️</span>
            <p>No image available</p>
          </div>
        )}
      </div>

      <div className="food-content">
        <h3 className="food-name">{item.name}</h3>

        <p className="food-description">{item.description}</p>

        {item.ingredients && (
          <div className="food-detail">
            <strong>Ingredients:</strong>
            <p>{item.ingredients}</p>
          </div>
        )}

        {item.origin && (
          <div className="food-detail">
            <strong>Origin:</strong>
            <p>{item.origin}</p>
          </div>
        )}

        {item.interestingFacts && (
          <div className="food-detail interesting-fact">
            <strong>💡 Did you know?</strong>
            <p>{item.interestingFacts}</p>
          </div>
        )}

        {item.allergies && item.allergies.length > 0 && (
          <div className="allergies-section">
            <strong className="allergies-title">⚠️ Possible Allergens:</strong>
            <div className="allergies-tags">
              {item.allergies.map((allergy, index) => (
                <span key={index} className="allergy-tag">
                  {allergy}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FoodCard;
