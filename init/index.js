const mongoose = require("mongoose");
const initdata = require("./data.js");
const listing = require("../models/listing.js"); // ✅ corrected path

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
    initDB();
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await listing.deleteMany({});
  initData = initData.data.map((obj) => ({...obj, owner: "68e657b83e39e304e988f9ca"}));
  await listing.insertMany(initdata.data);
  console.log("data was initialized");
};
