import React, { useState } from 'react';
import Header from './components/Header';
import MenuScanner from './components/MenuScanner';
import FoodGrid from './components/FoodGrid';
import LoadingSpinner from './components/LoadingSpinner';
import './styles/App.css';

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleScanComplete = (items) => {
    setFoodItems(items);
    setLoading(false);
  };

  const handleScanStart = () => {
    setLoading(true);
    setError(null);
    setFoodItems([]);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setLoading(false);
  };

  const handleClearResults = () => {
    setFoodItems([]);
    setError(null);
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="container">
          <MenuScanner
            onScanStart={handleScanStart}
            onScanComplete={handleScanComplete}
            onError={handleError}
          />

          {loading && <LoadingSpinner />}

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={handleClearResults} className="btn-secondary">
                Try Again
              </button>
            </div>
          )}

          {foodItems.length > 0 && !loading && (
            <>
              <div className="results-header">
                <h2>Found {foodItems.length} delicious items!</h2>
                <button onClick={handleClearResults} className="btn-secondary">
                  Scan Another Menu
                </button>
              </div>
              <FoodGrid items={foodItems} />
            </>
          )}

          {foodItems.length === 0 && !loading && !error && (
            <div className="welcome-message">
              <h2>Welcome to FoodieMe!</h2>
              <p>Scan a menu to discover food items with images, descriptions, and allergy information.</p>
              <div className="feature-list">
                <div className="feature">📸 Scan any menu</div>
                <div className="feature">🍕 Get food images</div>
                <div className="feature">📝 View descriptions</div>
                <div className="feature">⚠️ Check allergies</div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 FoodieMe. Scan. Discover. Enjoy.</p>
      </footer>
    </div>
  );
}

export default App;
