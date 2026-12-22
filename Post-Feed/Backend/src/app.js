require("dotenv").config();

// Your server code here
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const postmodel = require("./models/postModel.js");
const uploadFile = require("./services/storageServices.js");

const app = express();
app.use(cors());
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  console.log(req.body);
  console.log(req.file);
  const result = await uploadFile(req.file.buffer);
  console.log(result);

  const post = await postmodel.create({
    image: result.url,
    caption: req.body.caption,
  });

  return res.status(201).json({
    message: "Post created successfully",
    post: post,
  });
});

app.get("/posts", async (req, res) => {
  const posts = await postmodel.find();
  res.status(200).json({
    posts: posts,
  });
});

module.exports = app;
