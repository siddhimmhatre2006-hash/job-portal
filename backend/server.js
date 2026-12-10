
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("CareerConnect Backend is running successfully!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "CareerConnect API is working!"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CareerConnect server running on port ${PORT}`);
});
