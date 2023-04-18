const express = require ('express');
const app = express();
const errorMiddleware = require("./middleware/error")
const { initializingPassport, isAuthenticated } = require("./PassportConfig/passportConfig");
const passport = require("passport");
const cookieParser = require ("cookie-parser");
const expressSession = require("express-session");

initializingPassport(passport);

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(expressSession({secret: "secret", resave: false, saveUninitialized: false}));

app.use(passport.initialize());
app.use(passport.session());

//Route imports
const log = require("./routes/routes");

app.use("/api/v1", log);

//middleware for error
app.use(errorMiddleware)


module.exports= app;