const express = require("express");
require("dotenv").config();
const expenseRoutes = require("./routes/expenseRoutes");
require("./db/db.js");

const app = express();
app.use(express.json());

app.use("/", expenseRoutes);

const PORT = process.env.EXPENSES_API_PORT || 8001;
app.listen(PORT, async () => {
  console.log(`Expenses service running on port ${PORT}`);
});