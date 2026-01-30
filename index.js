const connectToMongo = require("./db");
connectToMongo();
const cors = require("cors");
const express = require("express");

const app = express(); // ✅ only once
const port = 8000;

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/notes", require("./routes/notes"));

// Start server
app.listen(port, () => {
  console.log(`iNotebook backend listening on port http://localhost:${port}`);
});
