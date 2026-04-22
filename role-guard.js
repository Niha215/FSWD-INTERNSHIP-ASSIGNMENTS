const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// AUTH middleware
function auth(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) return res.sendStatus(403);

  try {
    req.user = jwt.verify(token, "secret");
    next();
  } catch {
    res.sendStatus(403);
  }
}

// ROLE middleware
function isAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.sendStatus(403);
  }
  next();
}

// ROUTES
app.get("/user", auth, (req, res) => {
  res.send("User route accessed");
});

app.get("/admin", auth, isAdmin, (req, res) => {
  res.send("Admin route accessed");
});

// LOGIN (to generate token)
app.post("/login", (req, res) => {
  const token = jwt.sign(
    { username: req.body.username, role: req.body.role },
    "secret"
  );

  res.json({ token });
});

app.listen(3001, () => console.log("Role guard running"));