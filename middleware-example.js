// middleware-example.js
const express = require("express");
const app = express();
const PORT = 3000;

// Application-level middleware (Logger)
app.use((req, res, next) => {
  console.log(`Request Method: ${req.method}, URL: ${req.url}`);
  next(); // pass control to next middleware/route
});

// Built-in middleware
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.send("Hello! Middleware is working yes");
});

app.post("/data", (req, res) => {
  res.send(`You sent: ${JSON.stringify(req.body)}`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
