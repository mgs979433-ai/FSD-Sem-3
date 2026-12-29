# Experiment 07 – MongoDB Installation and Database Creation

## Objective

Install and configure MongoDB locally (or connect via MongoDB Atlas), establish a successful connection using `mongosh`, create the `studentDB` database and `students` collection, and verify both.

---

## Part A: Local MongoDB Setup (Windows)

### 1. Installed Components
- **MongoDB Community Server**: `v9.0.9`
- **MongoDB Shell (`mongosh`)**: `v2.14.4`
- **Installation Path**: `D:\MongoDB\`
  - Server binary: `D:\MongoDB\Server\9.0\bin\mongod.exe`
  - Shell binary: `D:\MongoDB\mongosh\bin\mongosh.exe`
  - Data directory: `D:\MongoDB\data`
  - Log directory: `D:\MongoDB\log\mongod.log`
  - Config file: `D:\MongoDB\mongod.cfg`

> **Alternative (Standard MSI / `winget`):**
> You can also install MongoDB via `winget install --id MongoDB.Server` and `winget install --id MongoDB.Shell` (or the MongoDB Community MSI installer from `https://www.mongodb.com/try/download/community`).

### 2. Configuration (`mongod.cfg`)
```yaml
storage:
  dbPath: D:\MongoDB\data

systemLog:
  destination: file
  logAppend: true
  path: D:\MongoDB\log\mongod.log

net:
  port: 27017
  bindIp: 127.0.0.1
```

### 3. Start MongoDB Server
```powershell
mongod --config D:\MongoDB\mongod.cfg
```

### 4. Connect Using MongoDB Shell (`mongosh`)
In a separate terminal:
```powershell
mongosh
```
By default, `mongosh` connects to `mongodb://127.0.0.1:27017`.

---

## Part B: Alternative – MongoDB Atlas Setup (Cloud)

If you prefer a cloud database instead of a local server:
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Database Access**, create a database user with read/write privileges.
3. Under **Network Access**, allow your IP address.
4. Copy the connection string (`mongodb+srv://<username>:<password>@<cluster-url>/studentDB`) and connect with:
   ```powershell
   mongosh "mongodb+srv://<username>:<password>@<cluster-url>/studentDB"
   ```

---

## Part C: Database and Collection Creation (`studentDB.students`)

Run the following commands inside `mongosh`:

```javascript
// 1. Switch to (or create) the studentDB database
use studentDB

// 2. Explicitly create the students collection
db.createCollection("students")

// 3. Verify the collection exists inside studentDB
show collections

// 4. Verify studentDB appears in the database list
show dbs
```

### How MongoDB Creates Databases & Collections
- `use studentDB` sets the active database handle to `studentDB`. MongoDB creates databases lazily—a database is persisted on disk and shown by `show dbs` once it contains at least one collection or document.
- `db.createCollection("students")` creates the `students` collection immediately inside `studentDB`, making both the collection and database visible right away.

---

## Verified Execution Output

Running the commands against the local MongoDB `v9.0.9` instance (`mongodb://127.0.0.1:27017`):

```text
createCollection: {"ok":1}
collections: ["students"]
databases: ["admin","config","local","studentDB"]
```

- `{"ok": 1}` confirms the `students` collection was created successfully.
- `show collections` / `db.getCollectionNames()` confirms `["students"]`.
- `show dbs` / `listDatabases` confirms `"studentDB"` is active and persisted.



