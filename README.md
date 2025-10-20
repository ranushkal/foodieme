# 🍽️ FoodieMe - Food Menu Scanner App

A mobile-first web application that scans food menus, extracts food item names, searches for images, and displays detailed information about each dish including ingredients, origin, and allergy warnings.

## ✨ Features

- 📸 **Menu Scanning**: Upload or capture menu photos to extract food items
- 🔍 **OCR Technology**: Automatic text recognition using Tesseract.js
- 🖼️ **Image Search**: Fetches relevant food images from Google Images
- 📝 **Rich Information**: Displays ingredients, origin, and interesting facts
- ⚠️ **Allergy Warnings**: Identifies common allergens for each food item
- 📱 **Mobile-First Design**: Optimized for mobile devices with responsive UI
- 🎨 **Beautiful Cards**: Clean, modern interface with image carousels

## 🛠️ Tech Stack

### Frontend
- React 18
- Axios for API calls
- CSS3 with responsive design
- Mobile-first approach

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Tesseract.js for OCR
- OpenAI API for food information
- Google Custom Search API for images

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Google Cloud API Key (for image search)
- Google Custom Search Engine ID
- OpenAI API Key (for food information)

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd foodieme
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd ../server
cp .env.example .env
```

Edit the `.env` file with your credentials:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/foodieme
GOOGLE_API_KEY=your_google_api_key_here
GOOGLE_CSE_ID=your_custom_search_engine_id_here
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

### 5. Setting Up Google Custom Search

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Custom Search API**
4. Create credentials (API Key)
5. Go to [Programmable Search Engine](https://programmablesearchengine.google.com/)
6. Create a new search engine
7. Select "Search the entire web"
8. Get your Search Engine ID

### 6. Setting Up OpenAI API

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys
4. Create a new API key
5. Copy and paste it in your `.env` file

### 7. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# For Linux
sudo systemctl start mongod

# For macOS with Homebrew
brew services start mongodb-community

# Or use MongoDB Atlas (cloud) by updating MONGODB_URI
```

## 🎯 Running the Application

### Development Mode

You need to run both the backend and frontend servers:

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend Server:**
```bash
cd client
npm start
# Client runs on http://localhost:3000
```

### Production Mode

**Build the frontend:**
```bash
cd client
npm run build
```

**Start the backend:**
```bash
cd ../server
npm start
```

## 📱 Usage

1. **Open the App**: Navigate to `http://localhost:3000` in your browser
2. **Scan Menu**: Click the "Scan Menu Photo" button
3. **Upload Image**:
   - On mobile: Take a photo of a menu or select from gallery
   - On desktop: Select a menu image from your files
4. **Wait for Processing**: The app will:
   - Extract text from the menu using OCR
   - Identify food items
   - Search for images
   - Fetch food information
5. **View Results**: Browse through food cards with:
   - Multiple images (swipe/click arrows)
   - Food name and description
   - Ingredients and origin
   - Interesting facts
   - Allergy warnings

## 📁 Project Structure

```
foodieme/
├── server/                  # Backend
│   ├── controllers/        # Request handlers
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── utils/             # Helper functions
│   ├── .env.example       # Environment template
│   ├── server.js          # Entry point
│   └── package.json       # Backend dependencies
│
├── client/                 # Frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── styles/       # CSS files
│   │   ├── App.js        # Main component
│   │   └── index.js      # Entry point
│   └── package.json       # Frontend dependencies
│
└── README.md              # This file
```

## 🔌 API Endpoints

### POST /api/scan
Upload and scan a menu image
- **Body**: FormData with 'menu' file
- **Response**: Array of food items with images and information

### GET /api/foods
Get all scanned food items
- **Response**: List of all food items in database

### GET /api/foods/:id
Get a specific food item by ID
- **Response**: Single food item details

### DELETE /api/foods/:id
Delete a food item
- **Response**: Success message

### GET /api/health
Health check endpoint
- **Response**: API status

## 🎨 Features in Detail

### OCR Menu Scanning
- Uses Tesseract.js for client-side OCR
- Extracts food names from menu images
- Filters out prices, headers, and irrelevant text
- Handles various menu formats

### Food Information
- Powered by OpenAI GPT-3.5
- Provides concise descriptions (under 100 characters)
- Lists main ingredients
- Identifies country of origin
- Shares interesting facts
- Detects common allergens

### Image Search
- Integrates with Google Custom Search API
- Fetches multiple images per food item
- Displays images in an interactive carousel
- Fallback to placeholder images when API is unavailable

### Mobile-First Design
- Responsive grid layout
- Touch-friendly controls
- Camera access on mobile devices
- Optimized images and loading
- Progressive Web App ready

## 🔧 Troubleshooting

### Common Issues

**MongoDB Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
Solution: Make sure MongoDB is running on your system

**OCR Not Working**
- Ensure the menu image is clear and well-lit
- Try images with high contrast
- Avoid extremely small or large text

**No Images Loading**
- Check your Google API credentials
- Verify Custom Search Engine is configured
- Check API quota limits

**OpenAI API Error**
```
Error: Invalid API key
```
Solution: Verify your OpenAI API key in `.env` file

## 🌟 Future Enhancements

- [ ] Multiple language support for OCR
- [ ] Nutrition information integration
- [ ] User accounts and saved favorites
- [ ] Restaurant reviews and ratings
- [ ] Dietary preference filters
- [ ] Social sharing features
- [ ] Voice search capability
- [ ] Augmented reality menu overlay

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ using the MERN Stack**
