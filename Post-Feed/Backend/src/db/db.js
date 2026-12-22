const mongoose = require("mongoose");
async function ConnectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to Dabatase");
}
module.exports = ConnectDB;
