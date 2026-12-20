const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from server");
});

app.get("/server", (req, res) => {
  res.send("Server is Running, ");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
