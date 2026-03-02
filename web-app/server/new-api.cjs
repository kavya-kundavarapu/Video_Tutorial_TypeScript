const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 5050;
const URL = "mongodb://127.0.0.1:27017";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let db;

async function startServer() {
  try {
    const client = new MongoClient(URL);
    await client.connect();

    db = client.db("video_tutorial");
    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error("❌ MongoDB Connection Failed", error.message);
  }
}

startServer();

/* ---------------- ROUTES ---------------- */

app.get("/get-videos", async (req, res) => {
  const data = await db.collection("tblvideos").find({}).toArray();
  res.send(data);
});
