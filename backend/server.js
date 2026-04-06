const express = require("express");
const cors = require("cors");
require("dotenv").config();

const summariseRoute = require("./routes/summarise");
const uploadRoute = require("./routes/upload");
const { NotepadText } = require("lucide-react");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", summariseRoute);
app.use("/api", uploadRoute);

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Medical Summariser Backend is running!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});