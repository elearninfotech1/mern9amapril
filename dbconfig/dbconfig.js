const mongoose = require('mongoose');
const conUrl = "mongodb+srv://elearninfotech1_db_user:THg0f7NI5MgMUA0m@mern9amapril.4ldowsa.mongodb.net/MERN9AMApril?appName=MERN9AMApril";

mongoose.connect(conUrl)
.then(() => {
    console.log("Connected to MongoDB");
})
.catch(err => {
    console.error("Error connecting to MongoDB", err);
});