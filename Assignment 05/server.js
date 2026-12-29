const mongoose = require('mongoose');
const { connectDatabase } = require('./config/db');
const Student = require('./models/Student');
const app = require('./app');

async function main() {
  try {
    await connectDatabase();
    // Wait for the unique email index before accepting requests.
    await Student.init();
    const port = Number(process.env.PORT || 5000);
    const server = app.listen(port, () => console.log(`Student API listening on port ${server.address().port}`));
    server.on('error', async error => {
      console.error('Server failed:', error.message);
      await mongoose.disconnect();
      process.exitCode = 1;
    });
    for (const signal of ['SIGINT', 'SIGTERM']) {
      process.once(signal, () => server.close(async () => { await mongoose.disconnect(); }));
    }
  } catch (error) {
    console.error('Startup failed:', error.message);
    await mongoose.disconnect();
    process.exitCode = 1;
  }
}

if (require.main === module) main();