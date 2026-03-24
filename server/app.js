var express = require("express");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
// Initierar middleware och route-kopplingar för API:t.

var app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Kopplar respektive route-modul till API-prefix.
app.use("/products", require("./routes/productRoute"));
app.use("/users", require("./routes/usersRoute"));
app.use("/cart", require("./routes/cartRoute"));

module.exports = app;
