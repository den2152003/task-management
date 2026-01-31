const express = require("express");
const database = require("./config/database.js");

require("dotenv").config();

const app = express();
const port =  process.env.PORT;

database.connect();

app.get("/task", (req, res) => {
    res.send("danh sach");
});

app.listen(port, () => {
    console.log("khởi chạy");
})