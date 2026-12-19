const mongoose = require("mongoose");
const initdata = require("./data");
const Listing = require("../models/listing");

const MONGO_URL = "mongodb://127.0.0.1:27017/AirBNB"; //Address of the database

//calling main function to connect to MongoDB
main()
  .then(() => {
    console.log("MongoDB is connected");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("Data was initialized");
};

initDB();


// const mongoose = require("mongoose");
// const Listing = require("../models/listing");
// const initData = require("./data.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/AirBNB";

// async function main() {
//     await mongoose.connect(MONGO_URL);
//     console.log("MongoDB connected");

//     // Update existing listings
//     for (let listing of initData.data) {
//         await Listing.findOneAndUpdate(
//             { title: listing.title },
//             {
//                 $set: {
//                     image: listing.image,
//                 },
//             },
//         );
//     }

//     console.log("All listing images updated!");

//     await mongoose.connection.close();
// }

// main().catch(console.error);
