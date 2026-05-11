require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const CallLog = require("./models/CallLog");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected");
})

.catch((err) => {
    console.log("❌ MongoDB Error");
    console.log(err);
});

// LOGIN API
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (
        username === "shubham" &&
        password === "shubham123"
    ) {

        const token = jwt.sign(
            { username },
            "secretkey"
        );

        res.json({ token });

    } else {

        res.status(401).json({
            message: "Invalid credentials"
        });
    }
});

// RECEIVE LOGS
app.post("/api/calllogs", async (req, res) => {

    try {

        await CallLog.insertMany(req.body);

        res.json({
            message: "Logs saved"
        });

    } catch (e) {

        res.status(500).json({
            error: e.message
        });
    }
});

// GET LOGS
app.get("/api/calllogs", async (req, res) => {

    try {

        const logs =
            await CallLog.find()
            .sort({ date: -1 });

        res.json(logs);

    } catch (e) {

        res.status(500).json({
            error: e.message
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running");
});