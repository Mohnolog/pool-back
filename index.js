require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cloudinary = require("cloudinary").v2;

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const userRoutes = require("./routes/user");
const excessFiltersRoutes = require("./routes/excess-filters");
const excessToCreateRoutes = require("./routes/excess-create");
const excessToUpdateRoutes = require("./routes/excess-update");
const excessCollectionRoutes = require("./routes/excess-collection");
const userCollectionRoutes = require("./routes/excess-limited");
const excessToDeleteRoutes = require("./routes/excess-delete");

app.use(excessFiltersRoutes);
// Avant userRoutes : sinon "/user/:userId" intercepte "/user/collections"
app.use(userCollectionRoutes);
app.use(userRoutes);
app.use(excessToCreateRoutes);
app.use(excessToUpdateRoutes);
app.use(excessCollectionRoutes);
app.use(excessToDeleteRoutes);

app.get("/", (req, res) => {
  res.status(201).json({
    message: "Welcome to the bagPool calculation API",
  });
});

app.all("*", (req, res) => {
  return res.status(404).json({ message: "page not found" });
});

app.listen(process.env.PORT, () => {
  console.log("3, 2,... ignition 🔥🔥🔥, server started 🚀🚀🚀");
});
