const mongoose = require('mongoose');

const uri = "mongodb+srv://samarth2428cseai164_db_user:Bjbfh4i7JsVD3LUd@ai-fsd.jjl3bee.mongodb.net/library_management?appName=AI-FSD";

mongoose.connect(uri)
  .then(() => {
    console.log("Successfully connected to MongoDB Atlas!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Mongoose connection error:");
    console.error(err);
    process.exit(1);
  });
