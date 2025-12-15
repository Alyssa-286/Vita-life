# 🔄 System Architecture & Data Flow Diagrams

## 1. Application Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     ONLINE BLOOD BANK SYSTEM                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐              ┌──────────────────────────┐
│    FRONTEND TIER        │              │    BACKEND TIER          │
│  (React + Tailwind)     │              │  (Express + MongoDB)     │
│                         │              │                          │
│ ┌─────────────────────┐ │              │ ┌────────────────────┐  │
│ │   Navbar Component  │ │  HTTP Fetch │ │  Express Server    │  │
│ ├─────────────────────┤ │◄───────────►│ ├────────────────────┤  │
│ │  Home Page          │ │  JSON Data  │ │  Routes:           │  │
│ │  - Feature Cards    │ │             │ │  - POST /donors    │  │
│ │  - Statistics       │ │             │ │  - GET /donors     │  │
│ ├─────────────────────┤ │             │ │  - GET /search     │  │
│ │  Register Donor     │ │             │ ├────────────────────┤  │
│ │  - Form Validation  │ │             │ │  Controllers       │  │
│ │  - API Integration  │ │             │ │  - Add Donor       │  │
│ ├─────────────────────┤ │             │ │  - Get All Donors  │  │
│ │  Search Donors      │ │             │ │  - Search Donors   │  │
│ │  - Filter Form      │ │             │ ├────────────────────┤  │
│ │  - Results Display  │ │             │ │  Mongoose Models   │  │
│ └─────────────────────┘ │             │ │  - Donor Schema    │  │
└─────────────────────────┘             │ │  - Validation      │  │
           ▲                            │ └────────────────────┘  │
           │                            │                          │
           │ Data Binding               │          ▲               │
           │ State Updates              │          │               │
           │                            │          │               │
           └────────────────────────────│──────────┘               │
                                        │                          │
                                        │  Database Queries        │
                                        │  Insert/Find/Filter      │
                                        │                          │
                                        └──────────┐───────────────┘
                                                   │
                                        ┌──────────▼──────────┐
                                        │    MONGODB ATLAS    │
                                        │  ┌────────────────┐ │
                                        │  │  donors (coll) │ │
                                        │  │  - Documents   │ │
                                        │  │  - Indexes     │ │
                                        │  └────────────────┘ │
                                        └─────────────────────┘
```

---

## 2. Frontend Architecture (React)

```
App Component (Root)
│
├── State: currentPage
│
├── Navbar Component
│   ├── Props: currentPage, setCurrentPage
│   └── Features: Navigation Links, Mobile Menu
│
├── Page Components (Conditional Rendering)
│   │
│   ├── Home Page
│   │   ├── Feature Cards
│   │   ├── Statistics Section
│   │   └── How It Works Section
│   │
│   ├── DonorRegistration Page
│   │   ├── State: formData, loading, message, errors
│   │   ├── Functions:
│   │   │   ├── validateForm()
│   │   │   ├── handleChange()
│   │   │   └── handleSubmit()
│   │   ├── API Call: addDonor()
│   │   └── UI: Form Fields + Messages
│   │
│   └── ReceiverSearch Page
│       ├── State: searchParams, donors, loading, searched
│       ├── Functions:
│       │   ├── handleChange()
│       │   ├── handleSearch()
│       │   ├── handleClear()
│       │   └── copyToClipboard()
│       ├── API Call: searchDonors()
│       └── UI: Search Form + Results Grid
│
└── Footer Component
    └── Copyright Information

```

---

## 3. Backend Architecture (Express)

```
server.js (Entry Point)
│
├── Middleware
│   ├── app.use(cors())
│   ├── app.use(express.json())
│   └── app.use(express.urlencoded())
│
├── Database Connection
│   └── connectDB() → MongoDB
│
├── Routes (URL Mapping)
│   └── app.use('/api/donors', donorRoutes)
│       │
│       ├── POST /api/donors
│       │   └── donorController.addDonor()
│       │
│       ├── GET /api/donors
│       │   └── donorController.getAllDonors()
│       │
│       └── GET /api/donors/search
│           └── donorController.searchDonors()
│
├── Controller Logic
│   ├── addDonor(req, res)
│   │   ├── Extract from req.body
│   │   ├── Create new Donor instance
│   │   ├── Validate with schema
│   │   ├── Save to database
│   │   └── Send response
│   │
│   ├── getAllDonors(req, res)
│   │   ├── Query all donors
│   │   └── Send response
│   │
│   └── searchDonors(req, res)
│       ├── Extract query params
│       ├── Build filter object
│       ├── Query with filters
│       └── Send response
│
├── Models (Mongoose)
│   └── Donor Schema
│       ├── Validations
│       ├── Indexes
│       └── Timestamps
│
└── Error Handling
    └── Catch & send error responses

```

---

## 4. Data Flow: Registering a Donor

```
┌──────────────────────────────────────────────────────────────────┐
│                   DONOR REGISTRATION FLOW                         │
└──────────────────────────────────────────────────────────────────┘

1. USER INTERACTION
   └─ User fills form on DonorRegistration page

2. STATE UPDATE
   ├─ Each input: onChange → handleChange()
   └─ formData state updated in React

3. FORM SUBMISSION
   └─ User clicks "Register as Donor"
   └─ handleSubmit(e) triggered

4. VALIDATION (CLIENT-SIDE)
   ├─ validateForm() checks all constraints
   │  ├─ Name: length >= 2
   │  ├─ Age: 18-65 range
   │  ├─ Blood Group: valid enum
   │  ├─ Phone: exactly 10 digits
   │  └─ City: non-empty
   ├─ If errors found:
   │  ├─ Display error messages
   │  └─ Stop execution
   └─ If valid: proceed to API call

5. API CALL (FRONTEND)
   ├─ fetch(POST /api/donors) with formData
   ├─ Headers: Content-Type: application/json
   └─ Body: JSON stringified formData

6. NETWORK TRANSMISSION
   └─ HTTP POST request to backend

7. REQUEST ROUTING (BACKEND)
   ├─ Express receives request
   ├─ Matches route: POST /api/donors
   └─ Calls: donorController.addDonor(req, res)

8. REQUEST PROCESSING
   ├─ Extract data from req.body
   ├─ Create new Donor instance:
   │  └─ const newDonor = new Donor(data)
   └─ Mongoose applies schema

9. VALIDATION (SERVER-SIDE)
   ├─ Schema validation runs:
   │  ├─ Check required fields
   │  ├─ Check type constraints
   │  ├─ Check enum values
   │  ├─ Check custom validators
   │  └─ Run regex patterns
   ├─ If validation fails:
   │  ├─ Throw ValidationError
   │  └─ Caught by catch block
   └─ If valid: continue

10. DATABASE OPERATION
    ├─ newDonor.save()
    ├─ MongoDB creates document
    ├─ Generates _id
    ├─ Adds createdAt timestamp
    └─ Returns saved document

11. RESPONSE GENERATION
    ├─ Create response object:
    │  ├─ success: true
    │  ├─ message: "Registered successfully"
    │  └─ data: savedDonor
    └─ Send JSON response with status 201

12. NETWORK TRANSMISSION
    └─ HTTP response back to frontend

13. RESPONSE HANDLING
    ├─ response.json() parses JSON
    ├─ Check response.success
    └─ If success:
       ├─ Update message state
       ├─ Reset form fields
       └─ Display success message

14. UI UPDATE
    ├─ React re-renders
    ├─ Success message displayed
    ├─ Form cleared
    └─ User sees confirmation

15. COMPLETION
    └─ Donor successfully registered in MongoDB!
```

---

## 5. Data Flow: Searching for Donors

```
┌──────────────────────────────────────────────────────────────────┐
│                     DONOR SEARCH FLOW                             │
└──────────────────────────────────────────────────────────────────┘

1. USER INTERACTION
   ├─ User navigates to "Find Donor"
   ├─ Enters blood group: "O+"
   ├─ Enters city: "Mumbai"
   └─ Clicks "Search"

2. SEARCH STATE UPDATE
   ├─ searchParams = { bloodGroup: "O+", city: "Mumbai" }
   └─ loaded = false

3. API CALL
   ├─ searchDonors("O+", "Mumbai")
   ├─ Builds query string: ?bloodGroup=O+&city=Mumbai
   ├─ fetch(GET /api/donors/search?...)
   └─ Loading state set to true

4. BACKEND ROUTING
   ├─ Express routes to: GET /api/donors/search
   └─ Calls: donorController.searchDonors(req, res)

5. QUERY PARAMETER EXTRACTION
   ├─ Extract from req.query:
   │  ├─ bloodGroup: "O+"
   │  └─ city: "Mumbai"
   └─ Store in searchParams object

6. FILTER BUILDING
   ├─ Initialize filter:
   │  └─ filter = { isAvailable: true }
   │
   ├─ Add bloodGroup filter:
   │  └─ filter.bloodGroup = "O+"
   │
   └─ Add city filter (case-insensitive):
      └─ filter.city = RegExp("Mumbai", "i")

7. DATABASE QUERY
   ├─ Donor.find(filter)
   │  └─ Searches MongoDB for matching documents
   │
   ├─ Filter conditions:
   │  ├─ isAvailable === true
   │  ├─ bloodGroup === "O+"
   │  └─ city matches "Mumbai" (any case)
   │
   └─ Returns array of matching donors

8. RESPONSE WITH RESULTS
   ├─ Response object:
   │  ├─ success: true
   │  ├─ count: 5
   │  └─ data: [donor1, donor2, ...]
   └─ Send 200 OK

9. FRONTEND RESPONSE HANDLING
   ├─ Parse JSON response
   ├─ Set donors = response.data
   ├─ Set searched = true
   └─ Set loading = false

10. UI RENDERING
    ├─ Display search results:
    │  ├─ For each donor, show card:
    │  │  ├─ Name, Age
    │  │  ├─ Blood Group (highlighted)
    │  │  ├─ Location
    │  │  ├─ Phone Number
    │  │  └─ "Copy Phone" Button
    │  │
    │  └─ If no donors found:
    │     └─ Show "No donors found" message
    │
    └─ User can now contact donors!
```

---

## 6. Database Schema Relationship

```
┌─────────────────────────────────────────┐
│          DONORS COLLECTION              │
├─────────────────────────────────────────┤
│ _id (ObjectId)                          │
│ name (String)                           │
│ age (Number)                            │
│ bloodGroup (String, enum)               │
│ phone (String)                          │
│ city (String)                           │
│ lastDonationDate (Date, nullable)       │
│ isAvailable (Boolean)                   │
│ createdAt (Date, auto)                  │
│ updatedAt (Date, auto)                  │
└─────────────────────────────────────────┘

Example Document:
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Raj Kumar",
  "age": 28,
  "bloodGroup": "O+",
  "phone": "9876543210",
  "city": "Delhi",
  "lastDonationDate": ISODate("2024-06-15"),
  "isAvailable": true,
  "createdAt": ISODate("2024-12-15T10:30:00Z"),
  "updatedAt": ISODate("2024-12-15T10:30:00Z")
}
```

---

## 7. API Request-Response Cycle

### POST /api/donors (Register Donor)

```
REQUEST:
┌──────────────────────────────────────────┐
│ Method: POST                             │
│ URL: http://localhost:5000/api/donors    │
│ Headers:                                 │
│   Content-Type: application/json         │
│ Body:                                    │
│ {                                        │
│   "name": "John Doe",                    │
│   "age": 28,                             │
│   "bloodGroup": "AB+",                   │
│   "phone": "9123456789",                 │
│   "city": "Mumbai",                      │
│   "isAvailable": true                    │
│ }                                        │
└──────────────────────────────────────────┘
              ↓
            SERVER
              ↓
RESPONSE:
┌──────────────────────────────────────────┐
│ Status: 201 Created                      │
│ Headers:                                 │
│   Content-Type: application/json         │
│ Body:                                    │
│ {                                        │
│   "success": true,                       │
│   "message": "Donor registered success" │
│   "data": {                              │
│     "_id": "...",                        │
│     "name": "John Doe",                  │
│     "age": 28,                           │
│     "bloodGroup": "AB+",                 │
│     "phone": "9123456789",               │
│     "city": "Mumbai",                    │
│     "isAvailable": true,                 │
│     "createdAt": "2024-12-15T...",      │
│     "updatedAt": "2024-12-15T..."       │
│   }                                      │
│ }                                        │
└──────────────────────────────────────────┘
```

### GET /api/donors/search?bloodGroup=O+&city=Delhi

```
REQUEST:
┌──────────────────────────────────────────────────────┐
│ Method: GET                                          │
│ URL: http://localhost:5000/api/donors/search?...    │
│ Query Params:                                        │
│   - bloodGroup: O+                                   │
│   - city: Delhi                                      │
└──────────────────────────────────────────────────────┘
              ↓
            SERVER
              ↓
RESPONSE:
┌──────────────────────────────────────────────────────┐
│ Status: 200 OK                                       │
│ Headers:                                             │
│   Content-Type: application/json                     │
│ Body:                                                │
│ {                                                    │
│   "success": true,                                   │
│   "count": 3,                                        │
│   "data": [                                          │
│     {                                                │
│       "_id": "...",                                  │
│       "name": "Donor 1",                             │
│       "age": 25,                                     │
│       "bloodGroup": "O+",                            │
│       "phone": "9876543210",                         │
│       "city": "Delhi",                               │
│       "isAvailable": true,                           │
│       ...                                            │
│     },                                               │
│     {                                                │
│       "_id": "...",                                  │
│       "name": "Donor 2",                             │
│       ...                                            │
│     },                                               │
│     ...                                              │
│   ]                                                  │
│ }                                                    │
└──────────────────────────────────────────────────────┘
```

---

## 8. Component Hierarchy

```
App
├── Navbar
│   ├── Logo (Click → Home)
│   ├── Desktop Navigation Menu
│   │   ├── Home Button
│   │   ├── Register Donor Button
│   │   └── Find Donor Button
│   └── Mobile Menu Toggle
│       ├── Mobile Navigation Menu
│       ├── Home Link
│       ├── Register Donor Link
│       └── Find Donor Link
│
├── Main Content (Page Routing)
│   ├── Home Page
│   │   ├── Header Section
│   │   ├── Feature Grid
│   │   │   ├── Register Feature Card
│   │   │   └── Search Feature Card
│   │   ├── Statistics Section
│   │   └── How It Works Section
│   │
│   ├── DonorRegistration Page
│   │   ├── Page Header
│   │   ├── Form Container
│   │   │   ├── Name Input
│   │   │   ├── Age Input
│   │   │   ├── Blood Group Select
│   │   │   ├── Phone Input
│   │   │   ├── City Input
│   │   │   ├── Date Input
│   │   │   ├── Availability Checkbox
│   │   │   └── Submit Button
│   │   ├── Error Messages
│   │   └── Success Message
│   │
│   └── ReceiverSearch Page
│       ├── Page Header
│       ├── Search Form
│       │   ├── Blood Group Select
│       │   ├── City Input
│       │   ├── Search Button
│       │   └── Clear Button
│       ├── Results Section
│       │   └── Donor Card Grid
│       │       ├── Donor Info
│       │       │   ├── Name & Age
│       │       │   ├── Blood Type Badge
│       │       │   ├── Location
│       │       │   ├── Phone
│       │       │   ├── Last Donation
│       │       │   └── Availability
│       │       └── Copy Phone Button
│       └── Empty State
│
└── Footer
    └── Copyright Info
```

---

## 9. Error Handling Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                   ERROR HANDLING FLOW                            │
└─────────────────────────────────────────────────────────────────┘

FRONTEND ERROR HANDLING:
┌─────────────────────────┐
│  try {                  │
│    API Call             │ ─── Network Error
│  } catch {              │     Validation Error
│    Set Error Message    │     Server Error
│    Display to User      │
│  } finally {            │
│    Stop Loading         │
│  }                      │
└─────────────────────────┘

BACKEND ERROR HANDLING:
┌─────────────────────────────────────────┐
│  try {                                  │
│    Process Request                      │
│    Validate Data                        │
│    Database Operation                   │
│  } catch (error) {                      │
│    Send Error Response (400/500)        │
│    Log Error Details                    │
│    Include Error Message                │
│  }                                      │
└─────────────────────────────────────────┘

USER FEEDBACK:
Frontend displays appropriate message:
├─ ✅ Success: Green message
├─ ❌ Error: Red error message
└─ ⚠️ Warning: Yellow warning message
```

---

## 10. Technology Stack Diagram

```
┌─────────────────────────────────────────────────────────┐
│                 TECHNOLOGY STACK                        │
└─────────────────────────────────────────────────────────┘

FRONTEND
├─ React 19.x
│  ├─ Hooks (useState)
│  └─ JSX Syntax
├─ Tailwind CSS 4.x
│  ├─ Utility-First CSS
│  └─ Responsive Design
├─ Vite
│  ├─ Development Server
│  ├─ Hot Module Replacement
│  └─ Build Tool
└─ Fetch API
   └─ HTTP Client

BACKEND
├─ Node.js
│  └─ JavaScript Runtime
├─ Express.js 4.x
│  ├─ Web Framework
│  ├─ Routing
│  └─ Middleware
├─ Mongoose
│  ├─ ODM (Object Data Mapper)
│  ├─ Schema Definition
│  └─ Validation
└─ CORS
   └─ Cross-Origin Requests

DATABASE
├─ MongoDB Atlas
│  ├─ Cloud Hosting
│  ├─ NoSQL Database
│  └─ Collections & Documents
└─ MongoDB Wire Protocol
   └─ Client-Server Communication

TOOLS
├─ npm (Package Manager)
├─ Git (Version Control)
├─ VS Code (Editor)
├─ Postman (API Testing)
└─ MongoDB Compass (Database GUI)
```

---

**Diagrams Created**: December 2025
**For**: AWT ABL - Online Blood Bank Project
