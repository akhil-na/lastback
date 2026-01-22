// Backend/server.js
const express = require("express");
const cors = require("cors");

// Import the database connection
const mongoose = require("./connection");

// Import Blog model
const BlogModel = require("./model");

const app = express();
const PORT = 3002;

// Middleware
app.use(express.json());
app.use(cors());

// ----------------------
// POST API: Add new blog
// ----------------------
app.post("/add", async (req, res) => {
  try {
    const blog = new BlogModel(req.body);
    await blog.save();
    res.status(201).send({ message: "Blog added successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error adding blog" });
  }
});

// ----------------------
// GET API: Fetch all blogs
// ----------------------
app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error fetching blogs" });
  }
});
// DELETE a blog by id
app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await BlogModel.findByIdAndDelete(id);
    res.send({ message: "Blog deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error deleting blog" });
  }
});

// UPDATE a blog by id
app.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBlog = await BlogModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.send({ message: "Blog updated successfully", blog: updatedBlog });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error updating blog" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
