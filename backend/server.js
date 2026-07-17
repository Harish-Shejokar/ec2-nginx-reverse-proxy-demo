const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory data store (resets when the server restarts — that's fine for now)
let todos = [
  { id: 1, text: "hey how u doin EC2", done: false },
  { id: 2, text: "Learn nginx reverse-proxy", done: false },
];
let nextId = 3;

// Health check — useful to confirm the server is alive
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// GET all todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// POST a new todo
app.post("/api/todos", (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: "text is required" });
  }
  const todo = { id: nextId++, text: text.trim(), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH toggle a todo's done state
app.patch("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: "not found" });
  todo.done = !todo.done;
  res.json(todo);
});

// DELETE a todo
app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length === before) {
    return res.status(404).json({ error: "not found" });
  }
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Todo backend listening on port ${PORT}`);
});
