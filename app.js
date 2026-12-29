const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync");
//2nd step create a server(localhost:8080)
app.get("/", (req, res) => {
  res.send("Hi, I am a simple server");
});

//6th step
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

// 3rd step connect to MongoDB creating main function
const MONGO_URL = "mongodb://127.0.0.1:27017/AirBNB"; //Address of the database
async function main() {
  await mongoose.connect(MONGO_URL);
}
//calling main function to connect to MongoDB
main()
  .then(() => {
    console.log("MongoDB is connected");
  })
  .catch((err) => {
    console.log(err);
  });

//5th step Display all listings to render {listing}
//index Route
app.get("/listings", wrapAsync(async (req, res) => {
  const allListing = await Listing.find({});
  if (allListing.length > 0) {
    console.log("Image object:", allListing[0].image);
    console.log("Image URL:", allListing[0].image.url);
  }
  // console.log("Image object:", allListing[0].image);
  // console.log("Image URL:", allListing[0].image.url);

  allListing.forEach((listing) => {
    console.log(listing.title, listing.image.url);
  });
  res.render("listings/index", { allListing });
}));


// 8th step new route {first create a route then search/find.id()} {/listings/new}
app.get("/listings/new", (req, res) => {
  res.render("listings/new");
});

//7th step Show Route {/listings/:id}
app.get(
  "/listings/:id",
  wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show", { listing });
  }),
);

//9th step create route
app.post("/listings", async (req, res) => {
  // let(title, Description, image, price, location, country) =req.body
  // let listing = req.body.listings;
  // console.log(listing);
  // res.send("Data received");

  const newListing = new Listing(req.body.listings);
  await newListing.save();
  res.redirect("/listings");
});

//10th step Edit route
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit", { listing });
});

//11th step Update route
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listings });
  res.redirect("/listings");
});

//12th step Delete route
app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  res.redirect("/listings");
});

//4th step check/create sample Listings
// app.get("/testListing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "My New Home",
//     description: "kolkata",
//     price: 1200,
//     location: "kolkata",
//     country: "India",
//   });

//   await sampleListing.save();
//   console.log("Sample was saved");
//   res.send("Successful");
// });
// app.use((err, req, res, next) => {
//   res.send("Something went wrong!");
// });

app.use((err, req, res, next) => {
  console.log("ERROR:", err);

  res.status(err.status || 500).send(err.message || "Something went wrong!");
});

//1st step connect to port(terminal)
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
