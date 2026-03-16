const express = require("express");
const app = express();

const healthRoutes = require("./routes/healthRoutes");


app.use(express.json());

app.use("/", healthRoutes);
