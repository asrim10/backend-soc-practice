import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// In-memory storage -

// GET all users -
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// GET single user -
app.get("/api/users/:id", (req, res) => {
  const id = req.params.id;
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.json(user);
});

// POST new user -
app.post("/api/users", (req, res) => {
  const { id, username, email, name, age } = req.body;

  if (!id || !username || !email || !name) {
    return res
      .status(400)
      .json({ error: "Id, Username, email, and name are required" });
  }

  const newUser = {
    id: id,
    username,
    email,
    name,
    age: age || null,
  };

  users.push(newUser);
  return res.status(201).json(newUser);
});

// PUT update user -
app.put("/api/users/:id");

// DELETE user -
app.delete("/api/users/:id", (req, res) => {
  const id = req.params.id;
  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  users.splice(userIndex, 1);
  return res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
