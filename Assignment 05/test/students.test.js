const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

// The temporary server is isolated from any configured local or Atlas database.
test('student records REST API with MongoDB', { timeout: 300000 }, async () => {
  let mongo, server;
  try {
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri('studentRecordsDB');
    await mongoose.connect(uri);
    server = spawn(process.execPath, ['server.js'], {
      cwd: path.resolve(__dirname, '..'),
      env: { ...process.env, MONGODB_URI: uri, PORT: '0' },
      stdio: ['ignore', 'pipe', 'pipe']
    });
    const base = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Server startup timed out')), 20000);
      server.stdout.on('data', chunk => {
        const match = chunk.toString().match(/listening on port (\d+)/);
        if (match) {
          clearTimeout(timer);
          resolve(`http://127.0.0.1:${match[1]}`);
        }
      });
      server.once('exit', code => {
        clearTimeout(timer);
        reject(new Error(`Server exited before startup: ${code}`));
      });
      server.once('error', reject);
    });
    async function request(method, route, body) {
      const response = await fetch(base + route, {
        method,
        ...(body === undefined ? {} : {
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        })
      });
      return { status: response.status, data: await response.json() };
    }
    const student = { name: 'Nisha Rao', email: 'nisha@example.com', age: 21, course: 'FSD' };
    const created = await request('POST', '/students', student);
    assert.equal(created.status, 201);
    assert.ok(created.data.enrollmentDate);
    const id = created.data._id;
    const collection = mongoose.connection.db.collection('students');
    assert.equal(await collection.countDocuments({ email: student.email }), 1);
    assert.equal((await request('POST', '/students', { ...student, email: 'NISHA@example.com' })).status, 409);
    assert.equal((await request('POST', '/students', { ...student, email: 'young@example.com', age: 17 })).status, 400);
    assert.equal((await request('GET', '/students')).data.length, 1);
    assert.equal((await request('GET', '/students?minAge=21')).data.length, 1);
    assert.equal((await request('GET', '/students?minAge=22')).data.length, 0);
    assert.equal((await request('GET', '/students?minAge=bad')).status, 400);
    assert.equal((await request('GET', `/students/${id}`)).data.name, student.name);
    const updated = await request('PUT', `/students/${id}`, { age: 23 });
    assert.equal(updated.status, 200);
    assert.equal((await collection.findOne({ email: student.email })).age, 23);
    assert.equal((await request('PUT', `/students/${id}`, { age: 17 })).status, 400);
    for (const method of ['GET', 'PUT', 'DELETE']) {
      const body = method === 'PUT' ? { age: 24 } : undefined;
      assert.equal((await request(method, '/students/invalid', body)).status, 400);
    }
    assert.equal((await request('DELETE', `/students/${id}`)).status, 200);
    assert.equal(await collection.countDocuments({}), 0);
    for (const method of ['GET', 'PUT', 'DELETE']) {
      const body = method === 'PUT' ? { age: 24 } : undefined;
      assert.equal((await request(method, `/students/${id}`, body)).status, 404);
    }
  } finally {
    if (server && server.exitCode === null) server.kill();
    await mongoose.disconnect();
    if (mongo) await mongo.stop();
  }
});