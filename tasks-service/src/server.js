const express = require("express");
require("dotenv").config();
const healthRoutes = require("./routes/healthRoutes");

const app = express();
app.use(express.json());

app.use("/", healthRoutes);

const PORT = process.env.TASKS_API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`Tasks service running on port ${PORT}`);
});
