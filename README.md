# FSD-Sem-3 – Full Stack Development Practicals

A complete collection of Full Stack Development (Semester 3) practical experiments covering Node.js core modules, Express.js servers, GraphQL, MongoDB database setup & CRUD operations, and REST API development with Mongoose.

---

## Experiments Overview

| Experiment | Topic | Folder |
|---|---|---|
| **Experiment 01** | Node.js Custom EventEmitter & Event Loop | [`Experiment 01/`](./Experiment%2001) |
| **Experiment 02** | File System CRUD Operations (`fs/promises`) | [`Experiment 02/`](./Experiment%2002) |
| **Experiment 03** | Basic Node.js HTTP Server | [`Experiment 03/`](./Experiment%2003) |
| **Experiment 04** | GraphQL API Module with Express | [`Experiment 04 API Module/`](./Experiment%2004%20API%20Module) |
| **Experiment 05** | Express.js In-Memory CRUD & Static Serving | [`Experiment 05/`](./Experiment%2005) |
| **Experiment 06** | Express.js HTML Page Routing | [`Experiment 06/`](./Experiment%2006) |
| **Experiment 07** | MongoDB Installation and Database Creation (`studentDB.students`) | [`Experiment 07/`](./Experiment%2007/README.md) |
| **Experiment 08** | MongoDB CRUD Operations (`queries.js`) | [`Experiment 08/`](./Experiment%2008/README.md) |
| **Experiment 09** | REST API Using Express.js, MongoDB & Mongoose | [`Experiment 09/`](./Experiment%2009/README.md) |
| **Experiment 10** | GitHub Deployment and Documentation | [`Experiment 10/`](./Experiment%2010/README.md) |

---

## Technologies Used

- **Runtime:** Node.js (`v24.x`)
- **Web Framework:** Express.js (`v5.x`)
- **Database & ODM:** MongoDB (`v9.x`), `mongosh` (`v2.x`), Mongoose (`v8.x`)
- **Environment Config:** `dotenv`
- **Other Modules (Earlier Experiments):** `http`, `events`, `fs/promises`, `express-graphql`, `graphql`

---

## Installation & Execution (Experiments 07–09)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) + [MongoDB Shell (`mongosh`)](https://www.mongodb.com/try/download/shell), or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Start MongoDB & Verify `studentDB` (Experiment 07)
Start your local MongoDB server (e.g., `mongod --config D:\MongoDB\mongod.cfg`), then connect via `mongosh`:
```javascript
use studentDB
db.createCollection("students")
show collections
show dbs
```

### 2. Run MongoDB CRUD Script (Experiment 08)
```powershell
cd "Experiment 08"
mongosh --file queries.js
```

### 3. Run Express + MongoDB REST API (Experiment 09)
```powershell
cd "Experiment 09"
npm install
Copy-Item .env.example .env
npm start
```

Update `Experiment 09/.env` if using MongoDB Atlas or a custom port:
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```

---

## REST API Endpoints (Experiment 09)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/students` | Add a new student (`name`, `age`, `course`, `email`) |
| `GET` | `/students` | Retrieve all students |
| `PUT` | `/students/:id` | Update a student by MongoDB `_id` |
| `DELETE` | `/students/:id` | Delete a student by MongoDB `_id` |

### Example API Requests (`curl`)

**Add a student:**
```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Ananya Singh","age":21,"course":"B.Tech CSE","email":"ananya.singh@example.com"}'
```

**Get all students:**
```bash
curl http://localhost:3000/students
```

**Update a student by ID:**
```bash
curl -X PUT http://localhost:3000/students/<STUDENT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":22,"course":"M.Tech AI"}'
```

**Delete a student by ID:**
```bash
curl -X DELETE http://localhost:3000/students/<STUDENT_ID>
```

---

## Security & Git Hygiene (Experiment 10)

- `.gitignore` excludes `node_modules/` and `.env` so dependencies and database credentials are never committed.
- `Experiment 09/.env.example` documents the required environment variables without real secrets.


