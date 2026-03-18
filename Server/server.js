const express = require('express');
const mongoose = require('mongoose');
const Rooms = require('./dbRooms');
const cors = require("cors");
const message = require('./dbMessages'); 

const app = express();
app.use(express.json());
app.use(cors());

const dburl = "mongodb+srv://kishore:Kishore-04@kishore04.n1uxl.mongodb.net/WhatsappClone";

mongoose.connect(dburl);
const db = mongoose.connection;

db.once("open", () => {
    console.log("Db connected");
});

app.get('/', (req, res) => {
    res.send("Hello from backend");
});

app.post('/group/create', async (req, res) => {
    try {
        const name = req.body.groupName;
        const data = await Rooms.create({ name: name });
        res.status(201).send(data);
    } catch (err) {
        res.status(500).send(err);
    }
});

app.post("/messages/new", async (req, res) => {
    try {
        const data = await message.create(req.body);
        res.status(201).send(data);
    } catch (err) {
        res.status(500).send(err);
    }
});

app.get("/all/rooms", async (req, res) => {
    try {
        const data = await Rooms.find({});
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send(err);
    }
});

// ✅ Fixed: send document directly, not data[0]
app.get("/room/:id", async (req, res) => {
    try {
        const data = await Rooms.findById(req.params.id);
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send(err);
    }
});

app.listen(5000, () => {
    console.log("Backend is running");
});