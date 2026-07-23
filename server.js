const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");

// Routes Import kar rahe hain
const userRoute = require("./routes/users");
const authRoute = require("./routes/auth");
const postRoute = require("./routes/posts");

dotenv.config();

// 🔌 MongoDB Connection Setup
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("Connected to MongoDB successfully! 😍");
})
.catch((err) => {
    console.log("MongoDB connection error ❌:", err);
});

// 🛠️ Middlewares (Frontend se data receive karne ke liye zaroori hain)
app.use(cors()); // Isse frontend aur backend bina error ke connect hote hain
app.use(express.json()); // Isse JSON data readable banta hai
app.use(helmet());
app.use(morgan("common"));

// 🛣️ API Endpoints Mapping
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/posts", postRoute); // Post aur Comment ke saare routes yahan chalenge

// 🚀 Server Port Settings
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}! 🚀`);
    console.log("✅ Auth, Posts & User Routes loaded successfully!");
});