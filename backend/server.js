// const express = require("express");

// const app = express();

// const PORT = 5100;

// app.get("/", (req, res) => {
//   res.send("Job Application Tracker Backend is Running!");
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const jobRoutes = require("./routes/jobRoutes");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
console.log("Mongo URI exists:", !!process.env.MONGO_URI);

connectDB();

const app = express();
app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);

app.use("/api/jobs", jobRoutes);

app.get("/", (req, res) => {
  res.send("Job Application Tracker Backend is Running!");
});

const PORT = process.env.PORT || 5100;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});