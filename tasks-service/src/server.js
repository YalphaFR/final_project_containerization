require("dotenv").config();

const express = require('express');
const app = express();
require("./db/db.js");

const taskRoutes = require('./routes/tasks');

app.use(express.json());

app.use('/tasks', taskRoutes);

const PORT = process.env.TASKS_API_PORT || 8002;
app.listen(PORT, "0.0.0.0", async () => {
  console.log(`Server running on port ${PORT}`);
});