const express = require("express");
require("dotenv").config();
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();
app.use(express.json());

// Main Expense Routes
app.use("/", expenseRoutes);

const PORT = process.env.EXPENSES_API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`Expenses service running on port ${PORT}`);
});