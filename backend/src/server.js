const app = require("./app");
const dotenv = require("dotenv")
const connectDatabase = require("./db/conn");



//handling unquate exeption
process.on("uncaughtException", (err)=>{
    console.log(`Error: ${err.message}`);
    console.log(`shuting down the server due to uncaughtException`);
    process.exit(1);
})

//config
dotenv.config({path : "./src/config/config.env"});

//connect database
connectDatabase();
const server = app.listen(process.env.PORT,()=>{
    console.log(`My server is started on http://localhost:${process.env.PORT}`);
})



//unhandle promise Rejection
process.on("unhandleRejection", err=>{
    console.log(`error:${err.message}`);
    console.log(`shuting down the server due to unhandle promise Rections`);
    server.close(()=>{
        process.exit(1);
    });
})
