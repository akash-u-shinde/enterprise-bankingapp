require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "Secure Banking API Running" });
});

app.post("/api/login", (req, res) => {
  const token = jwt.sign({ user: "admin" }, process.env.JWT_SECRET || "devsecret", {
    expiresIn: "1h"
  });
  res.json({ token });
});

module.exports = app;

if (require.main === module) {
  app.listen(5000, () => console.log("Backend running on 5000"));
}
