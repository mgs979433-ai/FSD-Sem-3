# Experiment 08 – MongoDB CRUD Operations

## Objective

Perform Create, Read, Update, and Delete (CRUD) operations on the `students` collection inside the `studentDB` database (`studentDB.students`) using MongoDB Shell (`mongosh`) commands.

---

## How to Run

Make sure MongoDB Server (`mongod`) is running, then execute [`queries.js`](./queries.js) from this folder:

```powershell
mongosh --file queries.js
```

---

## Operations & Explanations

### 1. Create – Insert 5 Student Records

**Query:**
```javascript
db.students.insertMany([
    {
        name: "Aarav Sharma",
        age: 19,
        course: "B.Tech CSE",
        email: "aarav.sharma@example.com"
    },
    {
        name: "Priya Verma",
        age: 22,
        course: "B.Tech IT",
        email: "priya.verma@example.com"
    },
    {
        name: "Rohan Mehta",
        age: 21,
        course: "BCA",
        email: "rohan.mehta@example.com"
    },
    {
        name: "Sneha Gupta",
        age: 20,
        course: "B.Tech ECE",
        email: "sneha.gupta@example.com"
    },
    {
        name: "Kabir Khan",
        age: 23,
        course: "MCA",
        email: "kabir.khan@example.com"
    }
]);
```

**Verified Output:**
```javascript
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b33e37700856be7089ed26d'),
    '1': ObjectId('6b33e37700856be7089ed26e'),
    '2': ObjectId('6b33e37700856be7089ed26f'),
    '3': ObjectId('6b33e37700856be7089ed270'),
    '4': ObjectId('6b33e37700856be7089ed271')
  }
}
```

**Output Explanation:**
- `acknowledged: true` confirms MongoDB wrote all 5 documents to `studentDB.students`.
- `insertedIds` lists the auto-generated unique `_id` (`ObjectId`) assigned to each of the 5 inserted documents.

---

### 2. Read – Find All Students Older Than 20

**Query:**
```javascript
db.students.find({ age: { $gt: 20 } })
```

**Verified Output:**
```javascript
[
  {
    _id: ObjectId('6b33e37700856be7089ed26e'),
    name: 'Priya Verma',
    age: 22,
    course: 'B.Tech IT',
    email: 'priya.verma@example.com'
  },
  {
    _id: ObjectId('6b33e37700856be7089ed26f'),
    name: 'Rohan Mehta',
    age: 21,
    course: 'BCA',
    email: 'rohan.mehta@example.com'
  },
  {
    _id: ObjectId('6b33e37700856be7089ed271'),
    name: 'Kabir Khan',
    age: 23,
    course: 'MCA',
    email: 'kabir.khan@example.com'
  }
]
```

**Output Explanation:**
- The `$gt` (greater than) comparison operator matches documents where `age > 20`.
- Out of the 5 students, 3 students (`Priya Verma` age `22`, `Rohan Mehta` age `21`, and `Kabir Khan` age `23`) are returned. `Aarav Sharma` (`19`) and `Sneha Gupta` (`20`) are excluded because neither is strictly greater than 20.

---

### 3. Update – Update a Student's Age Using `$set`

**Query:**
```javascript
db.students.updateOne(
    { email: "aarav.sharma@example.com" },
    { $set: { age: 21 } }
);
```

**Verified Output:**
```javascript
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
```

**Verification Query (`db.students.findOne({ email: "aarav.sharma@example.com" })`):**
```javascript
{
  _id: ObjectId('6b33e37700856be7089ed26d'),
  name: 'Aarav Sharma',
  age: 21,
  course: 'B.Tech CSE',
  email: 'aarav.sharma@example.com'
}
```

**Output Explanation:**
- `matchedCount: 1` confirms one document matched the email filter.
- `modifiedCount: 1` confirms `$set` updated `age` from `19` to `21` without overwriting `name`, `course`, or `email`.
- `findOne` verifies the updated value `age: 21` is persisted.

---

### 4. Delete – Delete One Student Record

**Query:**
```javascript
db.students.deleteOne({ email: "rohan.mehta@example.com" });
```

**Verified Output:**
```javascript
{
  acknowledged: true,
  deletedCount: 1
}
```

**Verification (`db.students.find()` & `db.students.countDocuments()`):**
- `deletedCount: 1` confirms `Rohan Mehta`'s document was removed.
- `db.students.countDocuments()` returns `4`, leaving `Aarav Sharma`, `Priya Verma`, `Sneha Gupta`, and `Kabir Khan` in `studentDB.students`.
