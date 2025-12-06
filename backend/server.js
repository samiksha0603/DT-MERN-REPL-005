const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

mongoose.connect("mongodb://127.0.0.1:27017/realEstate");


app.use("/auth", require("./routes/authRoutes"));
app.use("/property", require("./routes/propertyRoutes"));
app.use("/inquiry", require("./routes/inquiryRoutes"));
app.use("/admin", require("./routes/adminRoutes"));

app.listen(5000, () => console.log("Server Running on 5000"));
