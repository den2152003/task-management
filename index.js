const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const database = require("./config/database.js");
const route = require("./api/v1/routes/index.route.js");

require("dotenv").config();

const app = express();
const port =  process.env.PORT;

database.connect();


app.use(bodyParser.json()); 
app.use(cors());
app.use(cookieParser('DEN215'));

route(app);

app.listen(port, () => {
    console.log("khởi chạy");
})