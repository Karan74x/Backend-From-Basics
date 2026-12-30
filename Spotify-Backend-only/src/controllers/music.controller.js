const musicModel = require("../models/music.model.js");
const jwt = require("jsonwebtoken");
const albumModel = require("../models/album.model.js");
const { uploadFile } = require("../services/storage.service.js");

//Create Music
async function createMusic(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist") {
      return res.status(403).json({
        message: "You dont have acces to create music",
      });
    }

    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString("base64"));

    console.log("ImageKit Result:", result);

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: decoded.id,
    });

    res.status(201).json({
      message: "Music Created Successfully",
      music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist,
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(401).json({
      message: "Something went wrong",
      error: err.message,
    });
  }
}

//create album
async function createAlbum(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "artist") {
      return res.status(403).json({
        message: "You dont have access to create an album",
      });
    }

    const { title, musics } = req.body;

    const album = await albumModel.create({
      title,
      artist: decoded.id,
      musics: musics,
    });

    res.status(201).json({
      album: { id: album._id, title: album.title, artist: album.artist, music: album.musics },
    });
  } catch (err) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
}
module.exports = { createMusic, createAlbum };
