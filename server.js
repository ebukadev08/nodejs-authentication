require("dotenv").config();
const express = require("express");
const connectToDB = require("./databases/db");
const authRoute = require("./Routes/auth-router.js");
const homeRoute = require("./Routes/home-router.js");
const adminRoute = require("./Routes/admin-router.js");
const uploadImageRoutes = require("./Routes/image-router.js");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
connectToDB()
  .then(() => {
    app.use("/api/auth", authRoute);
    app.use("/api/home", homeRoute);
    app.use("/api/admin", adminRoute);
    app.use("/api/image", uploadImageRoutes);
    app.listen(PORT, () => {
      console.log(`server running on port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Failed to connect to Mongdb", err.message);
  });
