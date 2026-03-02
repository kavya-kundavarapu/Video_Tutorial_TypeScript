const mongoClient = require("mongodb").MongoClient;

console.log("MongoClient =", mongoClient);

mongoClient
  .connect("mongodb://127.0.0.1:27017")
  .then(() => console.log("Connected"))
  .catch((err) => console.log("Error:", err));
