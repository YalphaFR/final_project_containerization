const express = require("express");
const app = express();

const expenseRoutes = require("./routes/expenseRoutes");

app.use(express.json());

// Main Expense Routes
app.use("/", expenseRoutes);