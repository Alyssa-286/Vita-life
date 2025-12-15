# 🩸 Online Blood Bank - AWT ABL Project

A full-stack web application that connects blood donors and receivers during medical emergencies.

## 📋 Project Overview

### Objective

Create a centralized platform where blood donors can register and receivers can search for available donors based on blood group and location.

### Key Features

- ✅ Donor Registration with validation
- ✅ Search donors by blood group and location
- ✅ Real-time availability status
- ✅ Contact information display
- ✅ Responsive UI with Tailwind CSS
- ✅ RESTful API backend

---

## 🏗️ Architecture

### Technology Stack

**Frontend:**

- React 19.x (Vite)
- Tailwind CSS 4.x
- JavaScript ES6+

**Backend:**

- Node.js
- Express.js
- MongoDB + Mongoose
- CORS enabled

**Database:**

- MongoDB Atlas (Cloud)

### Architecture Pattern: MVC (Model-View-Controller)

```
FRONTEND                          BACKEND
┌─────────────────┐             ┌──────────────────┐
│  React Pages    │─────API────▶│  Express Routes  │
│  - Home         │◀────JSON───│  - POST /donors  │
│  - Register     │             │  - GET /donors   │
│  - Search       │             │  - GET /search   │
└─────────────────┘             └──────────────────┘
        │                               │
        ▼                               ▼
┌─────────────────┐             ┌──────────────────┐
│  API Service    │             │  Controllers     │
│  donorApi.js    │             │  - addDonor()    │
└─────────────────┘             │  - getAllDonors()│
                                │  - searchDonors()│
                                └──────────────────┘
                                        │
                                        ▼
                                ┌──────────────────┐
                                │  Mongoose Models │
                                │  - Donor Schema  │
                                └──────────────────┘
                                        │
                                        ▼
                                ┌──────────────────┐
                                │  MongoDB Atlas   │
                                │  - donors        │
                                └──────────────────┘
```

---

## 📁 Project Structure

### Frontend Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Home.jsx              # Landing page
│   │   ├── DonorRegistration.jsx # Donor signup form
│   │   └── ReceiverSearch.jsx    # Donor search interface
│   ├── components/
│   │   ├── Navbar.jsx            # Navigation bar
│   │   └── Navbar.css
│   ├── api/
│   │   └── donorApi.js           # API client functions
│   ├── App.jsx                   # Main app component
│   ├── App.css
│   ├── main.jsx
│   ├── index.css                 # Tailwind directives
│   └── assets/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
└── README.md
```

### Backend Structure

```
backend/
├── models/
│   └── Donor.js                  # MongoDB Donor schema
├── routes/
│   └── donorRoutes.js            # API endpoints
├── controllers/
│   └── donorController.js        # Business logic
├── middleware/
│   └── (Future: validation, auth, etc.)
├── config/
│   └── database.js               # MongoDB connection
├── server.js                     # Entry point
├── .env                          # Environment variables
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- MongoDB Atlas account (free tier available)
- VS Code or any code editor

### Installation

#### 1. Clone and Navigate

```bash
cd online-blood-bank
```

#### 2. Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (already created, update with your MongoDB URI)
# Edit .env and replace with your MongoDB Atlas connection string
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blood_bank

# Start backend server
npm run dev
```

Backend will run on: `http://localhost:5000`

#### 3. Setup Frontend

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173`

### MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster (free tier)
4. Create a database user with credentials
5. Get connection string and update `.env` file in backend
6. Replace `username`, `password`, and `cluster` in the connection string

---

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### 1. Register Donor (Create)

```
POST /donors
Content-Type: application/json

Request Body:
{
  "name": "John Doe",
  "age": 28,
  "bloodGroup": "O+",
  "phone": "9876543210",
  "city": "Mumbai",
  "lastDonationDate": "2024-06-15",
  "isAvailable": true
}

Response (201):
{
  "success": true,
  "message": "Donor registered successfully",
  "data": { /* donor object */ }
}
```

#### 2. Get All Donors (Retrieve)

```
GET /donors

Response (200):
{
  "success": true,
  "count": 5,
  "data": [ /* array of donors */ ]
}
```

#### 3. Search Donors (Filter)

```
GET /donors/search?bloodGroup=O+&city=Mumbai

Query Parameters:
- bloodGroup (optional): Blood group (e.g., "O+", "AB-")
- city (optional): City name (case-insensitive)

Response (200):
{
  "success": true,
  "count": 2,
  "data": [ /* matching donors */ ]
}
```

---

## 🔐 Data Validation

### Donor Model Validation

| Field            | Type    | Constraints                                                |
| ---------------- | ------- | ---------------------------------------------------------- |
| name             | String  | Required, 2+ characters                                    |
| age              | Number  | Required, 18-65 years                                      |
| bloodGroup       | String  | Required, must be valid (O+, O-, A+, A-, B+, B-, AB+, AB-) |
| phone            | String  | Required, exactly 10 digits                                |
| city             | String  | Required, non-empty                                        |
| lastDonationDate | Date    | Optional                                                   |
| isAvailable      | Boolean | Default: true                                              |

---

## 🎯 Learning Concepts (AWT Syllabus)

This project covers:

### 1. **Frontend Development (React)**

- Component-based architecture
- React Hooks (useState)
- Props and state management
- Event handling and form submissions
- API integration with fetch

### 2. **Backend Development (Node.js + Express)**

- Server setup and routing
- Middleware (CORS, JSON parsing)
- RESTful API design
- Error handling
- Environment variables

### 3. **Database (MongoDB)**

- Document-based modeling
- Schema validation
- CRUD operations
- Query operations with filters
- Timestamps (createdAt, updatedAt)

### 4. **Web Technologies**

- HTTP methods (GET, POST)
- Request/Response cycle
- JSON data format
- Cross-Origin Resource Sharing (CORS)

### 5. **Full-Stack Integration**

- Frontend-Backend communication
- API client functions
- Error handling across stack
- Data flow architecture

---

## 🧪 Testing the Application

### Manual Testing Steps

#### 1. Register a Donor

1. Open frontend: `http://localhost:5173`
2. Click "Register Donor"
3. Fill all fields with valid data
4. Click "Register as Donor"
5. Verify success message

#### 2. Search for Donors

1. Click "Find Donor" in navigation
2. Select a blood group
3. Enter a city name
4. Click "Search"
5. View matching donors

#### 3. Test with Backend API (using curl/Postman)

```bash
# Add donor
curl -X POST http://localhost:5000/api/donors \
  -H "Content-Type: application/json" \
  -d '{"name":"Ram","age":25,"bloodGroup":"O+","phone":"9123456789","city":"Delhi","isAvailable":true}'

# Get all donors
curl http://localhost:5000/api/donors

# Search donors
curl "http://localhost:5000/api/donors/search?bloodGroup=O%2B&city=Delhi"
```

---

## 🐛 Troubleshooting

### Backend Issues

**1. "MongoDB Connection Error"**

- Verify MongoDB URI in `.env` is correct
- Check network access in MongoDB Atlas (allow all IPs for development)
- Ensure database user credentials are correct

**2. "Port 5000 already in use"**

```bash
# On Windows, find process on port 5000
netstat -ano | findstr :5000
# Kill process
taskkill /PID <PID> /F
```

### Frontend Issues

**1. "Cannot GET /api/donors"**

- Ensure backend server is running
- Check API_BASE_URL in `src/api/donorApi.js`
- Verify CORS is enabled in backend

**2. "Tailwind styles not working"**

- Rebuild with: `npm run build`
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

---

## 📝 Code Examples

### Example 1: Creating a Donor (Backend)

```javascript
// controllers/donorController.js
exports.addDonor = async (req, res) => {
  try {
    const newDonor = new Donor(req.body);
    const savedDonor = await newDonor.save();
    res.status(201).json({
      success: true,
      message: "Donor registered successfully",
      data: savedDonor,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
```

### Example 2: Searching Donors (Frontend)

```javascript
// pages/ReceiverSearch.jsx
const handleSearch = async (e) => {
  e.preventDefault();
  const response = await searchDonors(
    searchParams.bloodGroup,
    searchParams.city
  );
  setDonors(response.data);
};
```

---

## 🔄 Data Flow Example

```
1. USER ENTERS DATA IN FORM
   ↓
2. REACT COMPONENT UPDATES STATE
   ↓
3. FORM VALIDATION (Client-side)
   ↓
4. API CALL TO BACKEND (POST /api/donors)
   ↓
5. EXPRESS RECEIVES REQUEST
   ↓
6. CONTROLLER PROCESSES DATA
   ↓
7. MONGOOSE VALIDATES SCHEMA
   ↓
8. DATA SAVED TO MONGODB
   ↓
9. RESPONSE SENT BACK TO FRONTEND
   ↓
10. REACT DISPLAYS SUCCESS MESSAGE
```

---

## 🚀 Future Enhancements

1. **Authentication**: Add login/logout for donors
2. **Admin Panel**: Manage donors and verify data
3. **Notifications**: Email/SMS alerts for new requests
4. **Ratings**: Donor ratings and reviews
5. **Blood Type Compatibility**: Show compatible blood types
6. **Donation History**: Track donor's donation records
7. **Maps Integration**: Show donors on a map
8. **Mobile App**: React Native version

---

## 📜 License

This project is created for educational purposes as part of the AWT ABL curriculum.

---

## 👨‍💻 Author Notes

This application demonstrates:

- Clean code structure and best practices
- Separation of concerns (MVC pattern)
- Full-stack development workflow
- Real-world problem solving

Perfect for learning MERN stack fundamentals!

---

**Last Updated**: December 2025
**Status**: ✅ Fully Functional
