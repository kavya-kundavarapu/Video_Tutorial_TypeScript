//to run api use "node api.js"
const express = require("express");
const cors = require("cors");
const { title } = require("process");
const { error } = require("console");
const mongoClient = require("mongodb").MongoClient;
const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//to get all categories
app.get("/get-categories", (req, res) => {
  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial");
    database
      .collection("tblCategories")
      .find({})
      .toArray()
      .then((documents) => {
        res.send(documents);
        res.end();
      });
  });
});
//to get admin
app.get("/get-admin", (req, res) => {
  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial");
    database
      .collection("tbladmin")
      .find({})
      .toArray()
      .then((documents) => {
        res.send(documents);
        res.end();
      });
  });
});

app.get("/get-users", (req, res) => {
  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial");
    database
      .collection("tblusers")
      .find({})
      .toArray()
      .then((documents) => {
        res.send(documents);
        res.end();
      });
  });
});
//to get all videos
app.get("/get-videos", (req, res) => {
  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial");
    database
      .collection("tblvideos")
      .find({})
      .toArray()
      .then((documents) => {
        res.send(documents);
        res.end();
      });
  });
});

app.get("/get-video/:id", (req, res) => {
  var id = parseInt(req.params.id);

  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial");

    database
      .collection("tblvideos")
      .find({ video_id: id })
      .toArray()
      .then((documents) => {
        res.send(documents);
        res.end();
      });
  });
});

//registering a new user
// app.post("/register-user", (req, res) => {
//   var user = {
//     userId: req.body.userId,
//     userName: req.body.userName,
//     password: req.body.password,
//     mobile: req.body.mobile,
//     email: req.body.email,
//   };
//   mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
//     var database = clientObj.db("video-tutorial");
//     database
//       .collection("tblusers")
//       .insertOne(user)
//       .then(() => {
//         console.log("user registered");
//         res.end();
//       });
//   });
// });
//registering a new user with duplicate check (Promise / .then() style)
app.post("/register-user", (req, res) => {
  const user = {
    userId: req.body.userId,
    userName: req.body.userName,
    password: req.body.password,
    mobile: req.body.mobile,
    email: req.body.email,
  };

  mongoClient
    .connect("mongodb://127.0.0.1:27017")
    .then((client) => {
      const db = client.db("video-tutorial");

      // Check if User ID already exists
      db.collection("tblusers")
        .findOne({ userId: user.userId })
        .then((existingUser) => {
          if (existingUser) {
            // ✅ Duplicate User ID
            res.send({ success: false, message: "User ID already exists" });
          } else {
            // ✅ Insert new user
            db.collection("tblusers")
              .insertOne(user)
              .then(() => {
                console.log("user registered");
                res.send({
                  success: true,
                  message: "User registered successfully",
                });
              })
              .catch((err) => {
                console.error(err);
                res
                  .status(500)
                  .send({ success: false, message: "Registration failed" });
              });
          }
        })
        .catch((err) => {
          console.error(err);
          res
            .status(500)
            .send({ success: false, message: "Registration failed" });
        });
    })
    .catch((err) => {
      console.error(err);
      res
        .status(500)
        .send({ success: false, message: "Database connection failed" });
    });
});

//to add new video
app.post("/add-video", (req, res) => {
  var video = {
    video_id: parseInt(req.body.video_id),
    title: req.body.title,
    description: req.body.description,
    Comments: req.body.comments,
    likes: parseInt(req.body.likes),
    views: parseInt(req.body.views),
    url: req.body.url,
    category_id: req.body.category_id,
  };
  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial");
    database
      .collection("tblvideos")
      .insertOne(video)
      .then(() => {
        console.log("video added");
        res.end();
      });
  });
});

///////////////archive logic/////////////
app.post("/archive-video", async (req, res) => {
  const archiveVideo = {
    userId: req.body.userId,
    video_id: req.body.video_id,
    title: req.body.title,
    url: req.body.url,
  };

  const client = await mongoClient.connect("mongodb://127.0.0.1:27017");
  const db = client.db("video-tutorial");

  const exists = await db.collection("tblarchive").findOne({
    userId: archiveVideo.userId,
    video_id: archiveVideo.video_id,
  });

  if (!exists) {
    await db.collection("tblarchive").insertOne(archiveVideo);
  }

  res.send({ message: "Archived" });
});

///to get archieved videos...//////
app.get("/get-archive/:userid", async (req, res) => {
  const userid = req.params.userid;

  const client = await mongoClient.connect("mongodb://127.0.0.1:27017");
  const db = client.db("video-tutorial");

  const archivedVideos = await db
    .collection("tblarchive")
    .find({ userId: userid })
    .toArray();

  res.send(archivedVideos);
});

////
app.delete("/remove-archive/:userId/:videoId", async (req, res) => {
  const { userId, videoId } = req.params;

  const client = await mongoClient.connect("mongodb://127.0.0.1:27017");
  const db = client.db("video-tutorial");

  await db.collection("tblarchive").deleteOne({
    userId,
    video_id: parseInt(videoId),
  });

  res.send({ message: "Removed from archive" });
});

//to edit a new video
app.put("/edit-video/:id", (req, res) => {
  var id = parseInt(req.params.id);
  var video = {
    video_id: parseInt(req.body.video_id),
    title: req.body.title,
    description: req.body.description,
    comments: req.body.comments,
    likes: parseInt(req.body.likes),
    views: parseInt(req.body.views),
    url: req.body.url,
    category_id: parseInt(req.body.category_id),
  };
  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial"); //through driver we are connecting to the mongodb
    database
      .collection("tblvideos")
      .updateOne({ video_id: id }, { $set: video })
      .then(() => {
        console.log("Video Updated..");
        res.end();
      });
  });
});
//updating the like button here..
app.put("/update-like/:id", (req, res) => {
  const videoId = parseInt(req.params.id);

  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    const database = clientObj.db("video-tutorial");
    database
      .collection("tblvideos")
      .updateOne({ video_id: videoId }, { $inc: { likes: 1 } })
      .then(() => {
        res.send({ message: "Like updated" });
      })
      .catch(() => {
        res.status(500).send({ message: "Error updating like" });
      });
  });
});
//updating video count...
// app.put("/update-view/:id", (req, res) => {
//   const videoId = parseInt(req.params.id);

//   mongoClient
//     .connect("mongodb://127.0.0.1:27017")
//     .then((clientObj) => {
//       const database = clientObj.db("video-tutorial");

//       database
//         .collection("tblvideos")
//         .updateOne({ video_id: videoId }, { $inc: { views: 1 } });
//     })
//     .then(() => {
//       res.send({ message: "View updated" });
//     })
//     .catch(() => {
//       res.status(500).send({ message: "Error updating view" });
//     });
// });

// app.put("/update-view/:id", async (req, res) => {
//   const videoId = parseInt(req.params.id);

//   try {
//     const client = await mongoClient.connect("mongodb://127.0.0.1:27017");
//     const database = client.db("video-tutorial");

//     const result = await database
//       .collection("tblvideos")
//       .updateOne({ video_id: videoId }, { $inc: { views: 1 } });

//     res.send({ message: "View updated", result });
//   } catch (error) {
//     res.status(500).send({ message: "Error updating view" });
//   }
// });

app.put("/update-view/:id", async (req, res) => {
  const videoId = parseInt(req.params.id);

  const client = await mongoClient.connect("mongodb://127.0.0.1:27017");
  const db = client.db("video-tutorial");

  await db
    .collection("tblvideos")
    .updateOne({ video_id: videoId }, { $inc: { views: 1 } });

  res.send({ message: "View incremented" });
});

//delete videos
app.delete("/delete-video/:id", (req, res) => {
  var id = parseInt(req.params.id);

  mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj) => {
    var database = clientObj.db("video-tutorial");

    database
      .collection("tblvideos")
      .deleteOne({ video_id: id })
      .then(() => {
        console.log("Video Deleted..");
        res.end();
      });
  });
});
//////
app.get("/watch-video/:id", (req, res) => {
  const videoId = parseInt(req.params.id);

  client
    .connect()
    .then((clientObj) => {
      const db = clientObj.db("video-tutorial");

      // 1️⃣ Increase view count
      return db
        .collection("tblvideos")
        .updateOne({ video_id: videoId }, { $inc: { views: 1 } })
        .then(() => {
          // 2️⃣ Fetch updated video
          return db.collection("tblvideos").findOne({ video_id: videoId });
        });
    })
    .then((video) => {
      res.send(video);
    })
    .catch((err) => {
      res.status(500).send(err);
    });
});
/////////////////////////
app.put("/like/:id", async (req, res) => {
  const videoId = parseInt(req.params.id);
  const client = await mongoClient.connect("mongodb://127.0.0.1:27017");
  const db = client.db("video-tutorial");

  await db
    .collection("tblvideos")
    .updateOne({ video_id: videoId }, { $inc: { likes: 1 } });

  res.send({ message: "Liked" });
});

app.put("/dislike/:id", async (req, res) => {
  const videoId = parseInt(req.params.id);
  const client = await mongoClient.connect("mongodb://127.0.0.1:27017");
  const db = client.db("video-tutorial");

  await db
    .collection("tblvideos")
    .updateOne({ video_id: videoId }, { $inc: { likes: -1 } });

  res.send({ message: "Disliked" });
});

app.listen(5050);
console.log(`API Started http://127.0.0.1:5050`);
//to run api use "node api.js"
//after any changes in this file must stop and run this file by using :"node api.cjs"
