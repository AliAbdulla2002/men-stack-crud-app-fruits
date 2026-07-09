

const dotenv = require("dotenv").config(); // making .env file available
const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");

const app = express();

const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Connect to MongoDB using connection string in .env
mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}`);
});

const Fruit = require('./models/fruit')

app.use(morgan("dev"));



app.listen(3000, () => {
    console.log('Listening on port 3000');
});




// CODE GAVEARD ====================================

// app.get('/fruits', async (req,res) => {
//     // Create a fruit object

//     const fruitData = {}

//     fruitData.name = 'Banana'
//     fruitData.isReadyToEat = true
    
//     // Use a mangoose method to add it ti the DB

//      let createdFruit = await Fruit.create (fruitData)

//     // View the created fruit

//     res.send(createdFruit)
// })