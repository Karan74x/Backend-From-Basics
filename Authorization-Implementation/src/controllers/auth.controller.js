const userModel = require("../models/user.model.js");
const jwt = require("jsonwebtoken");
async function registerUser(req, res) {
  const { username, email, password } = req.body;

  const user = userModel.create({
    username,
    email,
    password,
  });
}

module.exports = { registerUser };
