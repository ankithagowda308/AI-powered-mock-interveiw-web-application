const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  console.log('Starting MongoMemoryServer...');
  try {
    process.env.MONGOMS_DEBUG = '1';
    const mongoServer = await MongoMemoryServer.create();
    console.log('URI:', mongoServer.getUri());
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
})();
