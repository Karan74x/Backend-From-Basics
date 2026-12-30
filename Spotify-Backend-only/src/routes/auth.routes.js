const express = require("express");
const authController = require("../controllers/auth.controller.js");
const router = express.Router();

// Register API
router.post("/register", authController.registerUser);

//Login api
router.post("/login", authController.loginUser);
module.exports = router;

//Logout APP
router.post("/logout", authController.logoutUser);
