const Student = require('../models/Student');

const fields = ['name', 'email', 'age', 'course', 'enrollmentDate'];

// Only copy the student fields accepted by the API.
function studentFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return {};
  return Object.fromEntries(fields.filter(key => Object.hasOwn(body, key)).map(key => [key, body[key]]));
}

function validId(req, res, next) {
  if (!/^[a-fA-F0-9]{24}$/.test(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID.' });
  }
  next();
}

async function create(req, res) {
  const student = await Student.create(studentFields(req.body));
  res.status(201).json(student);
}

async function list(req, res) {
  const filter = {};
  if (req.query.minAge !== undefined) {
    const value = req.query.minAge;
    if (typeof value !== 'string' || !/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) {
      return res.status(400).json({ error: 'minAge must be a nonnegative integer.' });
    }
    filter.age = { $gte: Number(value) };
  }
  res.json(await Student.find(filter));
}

async function getById(req, res) {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found.' });
  res.json(student);
}

async function update(req, res) {
  const changes = studentFields(req.body);
  if (!Object.keys(changes).length) return res.status(400).json({ error: 'Provide student fields to update.' });
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { $set: changes },
    { new: true, runValidators: true }
  );
  if (!student) return res.status(404).json({ error: 'Student not found.' });
  res.json(student);
}

async function remove(req, res) {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found.' });
  res.json({ message: 'Student deleted.' });
}

module.exports = { create, list, getById, update, remove, validId };