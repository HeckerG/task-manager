const express = require("express");
const router = express.Router();

// In-memory storage
let tasks = [];
let nextId = 1;

// GET all tasks
router.get("/", (req, res) => {
  const sortedTasks = tasks.sort((a, b) => b.createdAt - a.createdAt);
  res.json(sortedTasks);
});

// CREATE task
router.post("/", (req, res) => {
  if (!req.body.title || req.body.title.trim() === "") {
    return res.status(400).json({ error: "Task title is required" });
  }

  const task = {
    _id: String(nextId++),
    title: req.body.title.trim(),
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  tasks.push(task);
  res.status(201).json(task);
});

// UPDATE task
router.put("/:id", (req, res) => {
  const task = tasks.find(t => t._id === req.params.id);
  
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (req.body.title !== undefined) {
    task.title = req.body.title.trim();
  }
  if (req.body.completed !== undefined) {
    task.completed = req.body.completed;
  }
  
  task.updatedAt = new Date();
  res.json(task);
});

// DELETE task
router.delete("/:id", (req, res) => {
  const index = tasks.findIndex(t => t._id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const deletedTask = tasks.splice(index, 1);
  res.json({ message: "Task deleted", task: deletedTask[0] });
});

module.exports = router;