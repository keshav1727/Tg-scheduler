const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const {
    scheduleMessage,
    cancelJob,
    getAllScheduledJobs,
} = require("./scheduler");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

let users = [];

app.post("/add-user", (req, res) => {
    const { name, telegramId } = req.body;
    if (!name || !telegramId) return res.status(400).json({ error: "Required" });

    users.push({ name, telegramId });
    res.json({ status: "added" });
});

app.get("/users", (req, res) => {
    res.json(users);
});

app.get("/schedules", (req, res) => {
    res.json(getAllScheduledJobs());
});

app.post("/schedule", (req, res) => {
    const id = scheduleMessage(req.body);
    res.json({ status: "scheduled", id });
});

app.delete("/schedule/:id", (req, res) => {
    const ok = cancelJob(req.params.id);
    if (!ok) return res.status(404).json({ error: "Not found" });
    res.json({ status: "cancelled" });
});

app.listen(process.env.PORT || 3000, () => {
    console.log(`🚀 Server running on ${process.env.PORT || 3000}`);
});
