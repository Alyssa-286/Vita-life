# 🚀 Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Get MongoDB Connection String

1. Go to https://www.mongodb.com/cloud/atlas
2. Create account → Create free cluster → Create database user
3. Copy connection string

### Step 2: Update Backend .env

Edit `backend/.env`:

```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/blood_bank
PORT=5000
NODE_ENV=development
```

### Step 3: Start Backend

```powershell
cd backend
npm install  # (if not already done)
npm run dev
```

✅ Backend running on `http://localhost:5000`

### Step 4: Start Frontend (New Terminal)

```powershell
cd frontend
npm install  # (if not already done)
npm run dev
```

✅ Frontend running on `http://localhost:5173`

### Step 5: Open in Browser

Click the frontend URL or go to: `http://localhost:5173`

---

## 📋 What You Can Do Now

### As a Donor:

1. Click "Register Donor"
2. Fill form with your details
3. Submit to register

### As a Receiver:

1. Click "Find Donor"
2. Enter blood group (e.g., "O+")
3. Enter city name
4. See matching donors
5. Copy phone number to contact

---

## 🔧 Useful Commands

### Frontend Development

```powershell
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run linter
```

### Backend Development

```powershell
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start server
```

---

## 💾 Project Files Created

### Backend

```
backend/
├── server.js                    ← Main entry point
├── package.json
├── .env                         ← Your credentials go here
├── config/database.js
├── models/Donor.js
├── controllers/donorController.js
└── routes/donorRoutes.js
```

### Frontend

```
frontend/
├── src/
│   ├── App.jsx                 ← Main component
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── DonorRegistration.jsx
│   │   └── ReceiverSearch.jsx
│   ├── components/
│   │   └── Navbar.jsx
│   ├── api/
│   │   └── donorApi.js         ← API calls
│   └── index.css               ← Tailwind setup
├── tailwind.config.js          ← Tailwind config
├── postcss.config.js
└── package.json
```

---

## 🆘 Common Issues & Solutions

### "Cannot connect to MongoDB"

✅ Check internet connection
✅ Verify MongoDB Atlas IP whitelist (allow 0.0.0.0)
✅ Check username/password in .env

### "Port already in use"

✅ Change PORT in .env to 5001
✅ Or kill process: `lsof -ti:5000 | xargs kill -9`

### "Tailwind CSS not working"

✅ Delete node_modules: `rm -rf frontend/node_modules`
✅ Reinstall: `npm install`

### "CORS error"

✅ Verify backend is running
✅ Check if frontend API_BASE_URL matches backend URL

---

## 📚 Learning Path

### Day 1: Setup

- [ ] Install Node.js and MongoDB
- [ ] Clone project
- [ ] Setup .env file
- [ ] Run backend and frontend

### Day 2: Frontend

- [ ] Understand React components
- [ ] Modify form fields
- [ ] Update styling with Tailwind

### Day 3: Backend

- [ ] Add new fields to Donor model
- [ ] Create new API endpoints
- [ ] Test with Postman/curl

### Day 4: Integration

- [ ] Connect new fields to frontend
- [ ] Add validation rules
- [ ] Test end-to-end

### Day 5: Enhancement

- [ ] Add new features
- [ ] Improve UI/UX
- [ ] Deploy to cloud

---

## 🎓 Concepts Explained

### MVC Architecture

- **Model** (database.js, Donor.js): Data structure
- **View** (React components): UI
- **Controller** (donorController.js): Business logic

### REST API Basics

- POST: Create data
- GET: Read data
- PUT: Update data (coming soon)
- DELETE: Delete data (coming soon)

### Form Validation

- Client-side: JavaScript checks before sending
- Server-side: MongoDB schema validates

### API Communication

```
Frontend (React)
    ↓ POST/GET
Server (Express)
    ↓ Query/Insert
Database (MongoDB)
    ↑ Returns data
Server (Express)
    ↑ JSON response
Frontend (React)
```

---

## 🎯 Next Steps

1. **Test the application thoroughly**
2. **Modify existing pages**
3. **Add new blood group options**
4. **Change colors in tailwind.config.js**
5. **Deploy backend to Render/Railway**
6. **Deploy frontend to Vercel/Netlify**

---

Happy Learning! 🩸
