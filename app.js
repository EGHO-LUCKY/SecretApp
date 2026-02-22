require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const ejs = require("ejs");
const User = require("./model/user");
const bcrypt = require("bcrypt");

const app = express();
app.set(express.static("public"));
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({extended: true}));


////////////////////////////CONNECT TO DB////////////////////////
main().catch(err=>console.log(err));
async function main () {
    await mongoose.connect(process.env.MONGO_URI);
    await console.log("Connected to Mongodb Atlas");
};

/////////////////////////////////ROUTE////////////////////////////
app.get("/", (req, res)=>{
    res.render("home");
});

app.get("/login", (req, res)=>{
    res.render("login");
});

app.post("/login", async (req, res)=>{
    const email = req.body.username;
    const password = req.body.password;

    const user = await User.findOne({email: email})
    if (user){
        await bcrypt.compare(password, user.password, (err, result)=>{
            if (!err){
                if (result) res.render("secrets");
        }})
    }
});

app.get("/register", (req, res)=>{
    res.render("register");
});

app.post("/register", async (req, res)=>{
    const email = req.body.username;
    const password = req.body.password;
    const saltRounds = 10;

    await bcrypt.hash(password, saltRounds, (err, hash)=>{
        if (!err){
            const user = new User({
                email, password: hash
            });
            user.save();
        } else console.log(err);
    })
    res.render("secrets");
});



const PORT = process.env.PORT;
app.listen(PORT, ()=>{
    console.log("Server is listening at Port", PORT);
});