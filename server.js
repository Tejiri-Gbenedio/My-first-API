const express = require("express");

const app = express();
const PORT = 3002;

// Endpoint 1
app.get("/", (req, res) => {
  res.json({
    message: "This backend server is running like Usain Bolt"
  });
});

// Endpoint 2
app.get("/about", (req, res) => {
  res.json({
    project: "Build your first API endpoint",
    name: "Tejiri Gbenedio",
    role: "FlyRank AI Backend Engineering Intern"
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});