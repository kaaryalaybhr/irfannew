const express = require ('express');
const app = express();
const errorMiddleware = require("./middleware/error")
const otp = require ("./otp/otp")

app.use(express.json());

//Route imports
const log = require("./routes/routes");

app.use("/api/v1", log);

//middleware for error
app.use(errorMiddleware)


module.exports= app;