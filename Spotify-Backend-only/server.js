require("dotenv").config();
const app = require("./src/app.js");
const connectDB = require("./src/db/db.js");
console.log("Mongo URI Loaded:", !!process.env.MONGO_URI);
connectDB();
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
