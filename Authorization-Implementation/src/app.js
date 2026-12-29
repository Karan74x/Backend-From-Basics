const express = require("express");
const authRoutes = require("./routes/auth.routes.js");
app.use("/api/auth", authRoutes);
const app = express();
app.use(express.json());
module.exports = app;
