const express = require('express');
const mongoose = require('mongoose');
const Rooms = require('./dbRooms');
const Message = require('./dbMessages');
const cors = require("cors");
const Pusher = require("pusher");

const app = express();

const pusher = new Pusher({
  appId: "2129295",
  key: "0a78fa0233f592d7c884",
  secret: "0c89dd75ff3b76e90feb",
  cluster: "ap2",
  useTLS: true
});

app.use(express.json());
app.use(cors());

// MongoDB Connection
const dburl = "mongodb+srv://kishore:Kishore-04@kishore04.n1uxl.mongodb.net/WhatsappClone";

mongoose.connect(dburl);

const db = mongoose.connection;
db.once("open", () => 
    {
        console.log("DB Connected ")
        const rootCollection = db.collection("rooms");
        const changeStream = rootCollection.watch();

        changeStream.on("change",(change)=>{
            if(change.operationType === 'insert'){
                const roomDetails = change.fullDocument;
                pusher.trigger("rooms","inserted",roomDetails);
            }else{
                console.log("Not expected event to trigger");
            }
        });

        const msgCollection = db.collection("messages");
        const changeStream1 = msgCollection.watch();

        changeStream1.on("change",(change)=>{
            if(change.operationType === 'insert'){
                const messageDetails = change.fullDocument;
                pusher.trigger("messages","inserted",messageDetails);
            }else{
                console.log("Not expected event to trigger");
            }
        });
    });


app.get('/', (req, res) => {
  res.send("Backend Running");
});

app.post('/group/create', async (req, res) => {
  try {
    const data = await Rooms.create({ name: req.body.groupName });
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

app.get("/room/:id", async (req, res) => {
  try {
    const data = await Rooms.findById(req.params.id);
    res.status(200).send(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.post("/messages/new", async (req, res) => {
  try {
    const data = await Message.create(req.body);
    res.status(201).send(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get("/messages/:id", async (req, res) => {
  try {
    const roomId = req.params.id;
    const data = await Message.find({ roomId: roomId }).sort({ timestamp: 1 });
    res.status(200).send(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});