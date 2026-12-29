const express = require("express");
const musicController = require("../controllers/music.controller.js");
const router = express.Router();
//Multer is used to post files,images,videos etc
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("music"), musicController.createMusic);

module.exports = router;
