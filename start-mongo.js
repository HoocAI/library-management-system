const { MongoMemoryServer } = require('mongodb-memory-server');
const fs = require('fs');

(async () => {
  try {
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    console.log(`Memory MongoDB running at: ${uri}`);
    
    // Write URI to .env so the main app can use it
    if (fs.existsSync('.env')) {
      let envContent = fs.readFileSync('.env', 'utf8');
      if (envContent.includes('MONGO_URI=')) {
        envContent = envContent.replace(/MONGO_URI=.*/g, `MONGO_URI=${uri}`);
      } else {
        envContent += `\nMONGO_URI=${uri}`;
      }
      fs.writeFileSync('.env', envContent);
      console.log('Updated .env with temporary MONGO_URI');
    }
    
    // Keep process alive
    console.log('Press Ctrl+C to stop the memory server.');
    process.stdin.resume(); // keep process running
  } catch (err) {
    console.error('Error starting memory server:', err);
    process.exit(1);
  }
})();
