// Backend/connection.js
const mongoose = require("mongoose");

// Connect to MongoDB Atlas
mongoose
  .connect(
    "mongodb+srv://tsakhilna_db_user:9itLu8laYiJbLcqT@finalretest.louqz6d.mongodb.net/blogapp?retryWrites=true&w=majority",
    
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log("DB connection error:", error);
  });

// Export mongoose so other files can use it
module.exports = mongoose;
