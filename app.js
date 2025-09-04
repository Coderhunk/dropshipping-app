const dotenv = require("dotenv");
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const ejs = require('ejs');
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");


app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));


app.use((req, res, next) => {
    res.locals.currentPath = req.path;
    next();
});


// connect to MongoDB
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/dropship";

main()
.then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log(err);
});
async function main() {
    await mongoose.connect(MONGO_URL);
}

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


// Index route - main page
app.get("/listings", async (req,res)=>{
   const allListings =  await Listing.find({})
   res.render("listings/index",{allListings})
})

// new route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs")
})

// create route
app.post("/listings", async (req,res)=>{
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings")
})

// men route
app.get("/listings/men",async (req,res)=>{
    const menListings = await Listing.find({ category: "men" });
    res.render("listings/men", { menListings });
})

// women route
app.get("/listings/women",async (req,res)=>{
    const womensListings = await Listing.find({ category: "women" });
    res.render("listings/women", { womensListings });
})

// electronics route
app.get("/listings/elect",async (req,res)=>{
    const electronicsListings = await Listing.find({ category: "electronics" });
    res.render("listings/elect", { electronicsListings });    
})

// others route
app.get("/listings/others",async (req,res)=>{
    const othersListings = await Listing.find({ category: "others" });
    res.render("listings/others", { othersListings });    
})

// Search bar
// Search route
app.get("/search", async (req, res) => {
  const query = req.query.q;

  if (!query) {
    return res.redirect("/listings"); // if search is empty
  }

  const results = await Listing.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } }
    ]
  });

  // Correct render path: "listings/search" (folder + file without .ejs)
  res.render("listings/search", { results, query });
});


// Show route
app.get("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id)
    res.render("listings/show",{listing})
})

// edit route
app.get("/listings/:id/edit", async(req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id)
    res.render("listings/edit",{listing})
})

// update route
app.put("/listings/:id",async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing})
    res.redirect(`/listings/${id}`)
})

// Delete route
app.delete("/listings/:id",async (req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing)
    res.redirect("/listings")
})