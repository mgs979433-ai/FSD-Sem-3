// Experiment 08: MongoDB CRUD Operations on studentDB.students
// Run with: mongosh --file queries.js

// Select (or create) the studentDB database
db = db.getSiblingDB("studentDB");

// Clean collection before running demo so the script can be re-run safely
db.students.drop();

print("=== 1. INSERT: Adding 5 student records ===");
const insertResult = db.students.insertMany([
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
printjson(insertResult);

print("\n=== Verify all inserted students ===");
printjson(db.students.find().toArray());

print("\n=== 2. FIND: Students older than 20 (age > 20) ===");
const olderThan20 = db.students.find({ age: { $gt: 20 } }).toArray();
printjson(olderThan20);

print("\n=== 3. UPDATE: Updating Aarav Sharma's age to 21 using $set ===");
const updateResult = db.students.updateOne(
    { email: "aarav.sharma@example.com" },
    { $set: { age: 21 } }
);
printjson(updateResult);

print("\n=== Verify updated student ===");
printjson(db.students.findOne({ email: "aarav.sharma@example.com" }));

print("\n=== 4. DELETE: Deleting Rohan Mehta's record ===");
const deleteResult = db.students.deleteOne({ email: "rohan.mehta@example.com" });
printjson(deleteResult);

print("\n=== Verify remaining students after delete ===");
printjson(db.students.find().toArray());
print("Total remaining documents: " + db.students.countDocuments());


