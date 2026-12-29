# Experiment 09 – REST API Using Express.js and MongoDB

## Objective

Build a fully functional REST API for student management using **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** with input validation, ObjectId validation, proper HTTP status codes, and centralized error handling.

---

## Folder Structure

```text
Experiment 09/
├── config/
│   └── db.js               # Mongoose connection setup
├── models/
│   └── Student.js          # Mongoose schema & validation
├── routes/
│   └── studentRoutes.js    # CRUD endpoints (/students)
├── .env.example            # Environment variable template
├── .gitignore              # Ignores node_modules/ and .env
├── package.json
├── server.js               # Express app entry point & error handler
└── README.md
```

---

## Setup and Running Locally

1. Navigate to the `Experiment 09` directory:
   ```powershell
   cd "Experiment 09"
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create a `.env` file from `.env.example`:
   ```powershell
   Copy-Item .env.example .env
   ```
   Default values in `.env.example`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   ```
4. Ensure MongoDB Server is running locally (or update `MONGODB_URI` with your MongoDB Atlas URI).
5. Start the API server:
   ```powershell
   npm start
   ```
   Expected console output:
   ```text
   MongoDB connected: 127.0.0.1/studentDB
   Server running at http://localhost:3000
   ```

---

## API Endpoints Summary

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| `GET` | `/` | Health check | `200 OK` |
| `POST` | `/students` | Add a new student | `201 Created` |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |

---

## Sample Requests & Verified Responses

### 1. `POST /students` – Add a New Student

**Request Body (`application/json`):**
```json
{
  "name": "Ananya Singh",
  "age": 21,
  "course": "B.Tech CSE",
  "email": "ananya.singh@example.com"
}
```

**Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "name": "Ananya Singh",
    "age": 21,
    "course": "B.Tech CSE",
    "email": "ananya.singh@example.com",
    "_id": "6b33e3a59c4dae4e846f95a5",
    "createdAt": "2026-12-29T16:45:25.287Z",
    "updatedAt": "2026-12-29T16:45:25.287Z",
    "__v": 0
  }
}
```

---

### 2. `GET /students` – Retrieve All Students

**Request:** `GET http://localhost:3000/students`

**Response (`200 OK`):**
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "_id": "6b33e37700856be7089ed26d",
      "name": "Aarav Sharma",
      "age": 21,
      "course": "B.Tech CSE",
      "email": "aarav.sharma@example.com"
    },
    {
      "_id": "6b33e37700856be7089ed26e",
      "name": "Priya Verma",
      "age": 22,
      "course": "B.Tech IT",
      "email": "priya.verma@example.com"
    }
  ]
}
```

---

### 3. `PUT /students/:id` – Update a Student by ID

**Request:** `PUT http://localhost:3000/students/6b33e3a59c4dae4e846f95a5`

**Request Body (`application/json`):**
```json
{
  "age": 22,
  "course": "M.Tech AI"
}
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "_id": "6b33e3a59c4dae4e846f95a5",
    "name": "Ananya Singh",
    "age": 22,
    "course": "M.Tech AI",
    "email": "ananya.singh@example.com",
    "createdAt": "2026-12-29T16:45:25.287Z",
    "updatedAt": "2026-12-29T16:45:25.356Z",
    "__v": 0
  }
}
```

---

### 4. `DELETE /students/:id` – Delete a Student by ID

**Request:** `DELETE http://localhost:3000/students/6b33e3a59c4dae4e846f95a5`

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "_id": "6b33e3a59c4dae4e846f95a5",
    "name": "Ananya Singh",
    "age": 22,
    "course": "M.Tech AI",
    "email": "ananya.singh@example.com",
    "createdAt": "2026-12-29T16:45:25.287Z",
    "updatedAt": "2026-12-29T16:45:25.356Z",
    "__v": 0
  }
}
```

---

## Error & Edge-Case Responses

| Case | Status Code | Response |
|---|---|---|
| Missing or invalid fields | `400 Bad Request` | `{ "success": false, "message": "Validation failed", "errors": [...] }` |
| Malformed JSON body | `400 Bad Request` | `{ "success": false, "message": "Invalid JSON payload" }` |
| Invalid MongoDB ObjectId | `400 Bad Request` | `{ "success": false, "message": "Invalid student ID format" }` |
| Non-existent student ID | `404 Not Found` | `{ "success": false, "message": "Student not found" }` |
| Duplicate student email | `409 Conflict` | `{ "success": false, "message": "A student with this email already exists" }` |
