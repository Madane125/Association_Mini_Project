const express = require("express");
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/post");
const dataModel = require("./models/data");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.urlencoded(path));
app.use(express.static(path.join(__dirname, "public")));

app.use(cookieParser());

app.get("/", function (req, res) {
  res.render("index");
});

app.get("/login", isLoggedIn, function (req, res) {
  res.render("login");
});

app.get("/account", function (req, res) {
  res.render("account");
});

app.post("/register", async function (req, res) {
  let { name, username, email, password, age } = req.body;
  let user = await userModel.findOne({ email });
  if (user) return res.status(500).send("User already register...");

  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      let user = await userModel.create({
        username,
        email,
        name,
        age,
        password: hash,
      });
      let token = jwt.sign({ email: email, userid: user._id }, "asdfghjkl");
      res.cookie("token", token);
      res.send("You Are Registered");
    });
  });
});

app.post("/login", async function (req, res) {
  let { email, password } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) return res.status(500).send("Something Went to Wrong.....");

  bcrypt.compare(password, user.password, function (err, result) {
    if (result) return res.status(200).redirect("/account");
    else res.redirect("/login");
  });
});

app.get("/logout", function (req, res) {
  res.cookie("token", "");
  res.redirect("/login");
});

app.get("/create", function (req, res) {
  res.render("details");
});
app.post("/create", function (req, res) {
  res.render("details");
});

function isLoggedIn(req, res, next) {
  console.log(req.cookies);
  next();
}

function isLoggedIn(req, res, next) {
  if (req.cookies.token == "") res.send("You must be loggedIn..");
  else {
    jwt.verify(req.cookies.token, "asdfghjkl");
  }
  next();
}

app.listen(3000);
