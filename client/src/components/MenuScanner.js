import React, { useRef, useState } from 'react';
import axios from 'axios';

function MenuScanner({ onScanStart, onScanComplete, onError }) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      onError('Please select a valid image file');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      onError('File size must be less than 10MB');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Upload and scan
    await uploadAndScan(file);
  };

  const uploadAndScan = async (file) => {
    onScanStart();

    const formData = new FormData();
    formData.append('menu', file);

    try {
      const response = await axios.post('/api/scan', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        onScanComplete(response.data.data);
        setPreview(null);
      } else {
        onError(response.data.message || 'Failed to scan menu');
      }
    } catch (error) {
      console.error('Upload error:', error);
      const errorMessage = error.response?.data?.message ||
                          error.response?.data?.error ||
                          'Failed to scan menu. Please try again.';
      onError(errorMessage);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="menu-scanner">
      <div className="scanner-card">
        <h2>📸 Scan Menu</h2>
        <p className="scanner-description">
          Take a photo of a menu or upload an image to discover food items
        </p>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept="image/*"
          capture="environment"
          style={{ display: 'none' }}
        />

        <button onClick={handleButtonClick} className="btn-primary scan-button">
          <span className="button-icon">📷</span>
          Scan Menu Photo
        </button>

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Menu preview" />
            <p className="preview-text">Processing image...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MenuScanner;
