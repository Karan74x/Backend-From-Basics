const express = require("express");
const noteModel = require("./models/notemodel");
const app = express();
app.use(express.json());

// Create Note
app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(201).json({
    message: "Note Created Successfully",
  });
});

//Get All Notes
app.get("/notes", async (req, res) => {
  const data = await noteModel.find(); //find returns an array[]
  res.status(200).json({
    message: "Notes fetched Successfully",
    notes: data,
  });
});

//Update note
app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const description = req.body.description;
  await noteModel.findByIdAndUpdate({ _id: id }, { description: description });
  res.status(200).json({
    message: "Note Updated Successfully",
  });
});

//Delete Note
app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findByIdAndDelete({ _id: id });
  res.status(200).json({
    message: "Note Deleted Successfully",
  });
});
module.exports = app;
