const express = require("express");
const musicController = require("../controllers/music.controller.js");
const authMiddelware = require("../middlewares/auth.middleware.js");
const router = express.Router();
//Multer is used to post files,images,videos etc
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

router.post(
  "/upload",
  authMiddelware.authArtist,
  upload.single("music"),
  musicController.createMusic
);

router.post("/album", authMiddelware.authArtist, musicController.createAlbum);

router.get("/", authMiddelware.authUser, musicController.getAllMusic);

router.get("/albums", authMiddelware.authUser, musicController.getAllAlbums);

module.exports = router;
