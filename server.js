const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const dotenv = require("dotenv").config(); // making .env file available
const express = require("express");
const methodOverride = require("method-override");
const morgan = require("morgan");
const path = require("path");
const mongoose = require("mongoose");
const Fruit = require("./models/fruit.js")

const app = express();

// Connect to MongoDB using connection string in .env
mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}`);
});

app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({extended: false}));
app.use(methodOverride("_method")); // new
app.use(morgan("dev"));

// HOME PAGE
app.get("/", (req, res) => {
    res.render("home.ejs");
});

// Get all fruits

app.get('/fruits' , async(req,res) => {
    let allFruits = await Fruit.find();
    console.log(allFruits)
    res.render("index.ejs" , {allFruits: allFruits})
    
})


// GET /fruits/new (form for creating fruits)
app.get("/fruits/new", async (req, res) => {
    res.render("new.ejs", {

    })
});

// POST /fruits (create fruit in database)
app.post("/fruits", async (req, res) => {
    const fruitData = {
        name: req.body.name,
    };

    fruitData.isReadyToEat = req.body.isReadyToEat === "on" ? true : false;

    let createdFruit = await Fruit.create(fruitData);

    res.redirect("/fruits")
});


app.get("/fruits/:fruitId", async (req, res) => {
  let foundFruit = await Fruit.findById(req.params.fruitId);
  res.render("show.ejs", { fruit: foundFruit });
});

app.delete("/fruits/:fruitId", async (req, res) => {
  await Fruit.findByIdAndDelete(req.params.fruitId);
  res.redirect("/fruits");
});

// GET localhost:3000/fruits/:fruitId/edit
app.get("/fruits/:fruitId/edit", async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId);
  res.render("edit.ejs", {
    fruit: foundFruit,
  });
});


// server.js

app.put("/fruits/:fruitId", async (req, res) => {
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }
  
  // Update the fruit in the database
  await Fruit.findByIdAndUpdate(req.params.fruitId, req.body);

  // Redirect to the fruit's show page to see the updates
  res.redirect(`/fruits/${req.params.fruitId}`);
});





app.listen(3000, () => {
    console.log('Listening on port 3000 💛💛💛💛');
});


// CODE GRAVEYARD ============================================

// CREATE ONE FRUIT
    // Create the fruit object
    // const fruitData = {
    //     name: "Apple",
    //     isReadyToEat: false,
    // };

    // Use mongoose method to add it to the DB
    // let createdFruit = await Fruit.create(fruitData);

// FIND ALL FRUITS
    // Use mongoose method to find all Fruits
    // let allFruits = await Fruit.find();

// FIND SPECIFIC FRUIT Ex. by name
    // Use mongoose method to find Fruit with sepecific name
    // let findApple = await Fruit.find({
    //     name: "Apple"
    // });

// FIND FRUITs THAT IS NOT READY
    // Use mongoose method to find Fruit that isReadyToEat is false
    // let notReady = await Fruit.find({
    //     isReadyToEat: false
    // });

// FIND FRUIT Ex. by name and update it
    // Use mongoose method to find Fruit nit ready to eat
    // let updatedFruit = await Fruit.findOneAndUpdate({name:"Apple"}, {name: "Pineapple"}, {new: true});

// SAME AS ABOVE BUT BY ID
    // let updatedFruit = await Fruit.findByIdAndUpdate("6a4f6b64980d3428ff714f44", {name: "BananaUpdated"}, {new: true});

// FIND BY ID AND DELETE FRUIT
    // let deletedFruit = await Fruit.findByIdAndDelete("6a4f6b64980d3428ff714f44");