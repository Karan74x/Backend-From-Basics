const mongoose = require("mongoose");

async function ConnectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Successfully connected to DataBase");
  } catch (err) {
    console.error("Database connection Error: ", err);
  }
}

module.exports = ConnectDB;
