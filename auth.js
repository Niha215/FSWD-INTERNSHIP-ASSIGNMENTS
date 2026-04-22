const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

let users = [];

// SIGNUP
app.post("/signup", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = {
    username: req.body.username,
    password: hashed
  };

  users.push(user);
  res.json({ message: "User created" });
});

// LOGIN
app.post("/login", async (req, res) => {
  const user = users.find(u => u.username === req.body.username);

  if (!user) return res.status(400).send("User not found");

  const valid = await bcrypt.compare(req.body.password, user.password);

  if (!valid) return res.status(400).send("Wrong password");

  const token = jwt.sign({ username: user.username }, "secret");

  res.json({ token });
});

app.listen(3000, () => console.log("Auth running"));