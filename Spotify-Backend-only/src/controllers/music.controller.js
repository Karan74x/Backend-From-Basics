const musicModel = require("../models/music.model.js");
const albumModel = require("../models/album.model.js");
const { uploadFile } = require("../services/storage.service.js");

//Create Music
async function createMusic(req, res) {
  const { title } = req.body;
  const file = req.file;

  const result = await uploadFile(file.buffer.toString("base64"));

  console.log("ImageKit Result:", result);

  const music = await musicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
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
}

//create album
async function createAlbum(req, res) {
  const { title, musics } = req.body;

  const album = await albumModel.create({
    title,
    artist: req.user.id,
    musics: musics,
  });

  res.status(201).json({
    album: { id: album._id, title: album.title, artist: album.artist, music: album.musics },
  });
}

async function getAllMusic(req, res) {
  const muscis = await musicModel.find().limit(2).populate("artist");

  res.status(200).json({
    message: "Music fetched successfully",
    musics: muscis,
  });
}

async function getAllAlbums(req, res) {
  const albums = await albumModel.find().populate("artist", "username email").populate("musics");
  res.status(200).json({
    message: "Album fetched successfully",
    albums: albums,
  });
}
module.exports = { createMusic, createAlbum, getAllMusic, getAllAlbums };
