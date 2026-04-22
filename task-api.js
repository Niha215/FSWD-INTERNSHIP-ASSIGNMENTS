const express = require("express");
const app = express();

app.use(express.json());

// In-memory storage
let tasks = [];

// ================= CREATE =================
app.post("/tasks", (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: tasks.length + 1,
    title: req.body.title
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ================= READ ALL =================
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ================= READ ONE =================
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
});

// ================= UPDATE =================
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.title = req.body.title || task.title;

  res.json(task);
});

// ================= DELETE =================
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  res.json({ message: "Task deleted" });
});

// ================= SERVER =================
app.listen(3000, () => {
  console.log("Task API running on port 3000");
});