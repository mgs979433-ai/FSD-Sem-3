# Experiment 10 – GitHub Deployment and Documentation

## Objective

Prepare and document the MongoDB and Express.js backend project (Experiments 07–09) along with the existing Full Stack Development experiments (Experiments 01–06) for clean, secure version control and submission on GitHub (`https://github.com/mgs979433-ai/FSD-Sem-3`).

---

## Security & Repository Hygiene Checklist

1. **Root & Project `.gitignore`**
   - Root [`.gitignore`](../.gitignore) and [`Experiment 09/.gitignore`](../Experiment%2009/.gitignore) exclude:
     - `node_modules/` (never push installed dependencies)
     - `.env`, `.env.local`, `.env.*.local` (never push database credentials or secrets)
     - `*.log` and OS temporary files (`.DS_Store`, `Thumbs.db`)
   - `.env.example` is explicitly allowed (`!.env.example`) so teammates and evaluators know which environment variables are required.

2. **Environment Variable Template (`.env.example`)**
   - Located at [`Experiment 09/.env.example`](../Experiment%2009/.env.example):
     ```env
     PORT=3000
     MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
     ```
   - Never hardcode MongoDB Atlas passwords or connection credentials in source files.

3. **Clean Project Structure**
   ```text
   FSD-Sem-3/
   ├── .gitignore
   ├── README.md
   ├── Experiment 01/ ... Experiment 06/   (preserved untouched)
   ├── Experiment 07/
   │   └── README.md
   ├── Experiment 08/
   │   ├── queries.js
   │   └── README.md
   ├── Experiment 09/
   │   ├── config/
   │   │   └── db.js
   │   ├── models/
   │   │   └── Student.js
   │   ├── routes/
   │   │   └── studentRoutes.js
   │   ├── .env.example
   │   ├── .gitignore
   │   ├── package.json
   │   ├── server.js
   │   └── README.md
   └── Experiment 10/
       └── README.md
   ```

---

## Pre-Push Verification Commands

Before committing and pushing to GitHub, verify that no `.env` or `node_modules` directory is staged or tracked:

```powershell
git status
git ls-files | Select-String -Pattern "node_modules|\.env$"
```

Expected result for the second command: no output (meaning neither `node_modules` nor `.env` is tracked by Git).

---

## Git Commit and Push Steps

Run the following commands from the `FSD-Sem-3` root directory:

```powershell
# 1. Check current repository status and remote
git status
git remote -v

# 2. Stage all new and updated files
git add .

# 3. Double-check staged files (confirm no .env or node_modules)
git status

# 4. Commit the changes
git commit -m "Complete Experiments 07, 08, 09, and 10 (MongoDB, CRUD, Express REST API, Docs)"

# 5. Push to the main branch on GitHub
git push origin main
```

---

## Technologies Used

- **Node.js** & **Express.js** (REST API server)
- **MongoDB** & **Mongoose** (NoSQL database & ODM)
- **dotenv** (environment variable management)
- **mongosh** (MongoDB Shell for database setup & CRUD operations)
- **Git & GitHub** (version control & remote repository hosting)

