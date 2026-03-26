const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://ishitadatabase:ishita123@cluster0.hzn5acr.mongodb.net/contactDB?retryWrites=true&w=majority")

.then(()=>{
    console.log("MongoDB Connected");
})
.catch((err)=>{
    console.log(err);
});

app.use("/api/contacts", require("./routes/contactRoutes"));

app.listen(5000, ()=>{
    console.log("Server running on port 5000");
});