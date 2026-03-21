const Expense = require('../models/expenseModel');

exports.addExpense = async (req, res) => {
    try {
        const { description, amount, paidBy } = req.body;
        const newExpense = await Expense.create(description, amount, paidBy);
        res.status(201).json(newExpense);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.getAll();
        res.json(expenses);
    } catch (err) {
        console.error("ERROR in getExpenses:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.getBalance = async (req, res) => {
    try {
        const expenses = await Expense.getAll();
        const roommates = ["Alice", "Bob", "Charlie"]; // Can be expanded later

        const totalSpent = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
        const sharePerPerson = totalSpent / roommates.length;

        const balances = roommates.map(name => {
            const paidByPerson = expenses
                .filter(exp => exp.paid_by === name)
                .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

            return {
                name,
                totalPaid: paidByPerson,
                balance: (paidByPerson - sharePerPerson).toFixed(2)
            };
        });

        res.json({ totalSpent, sharePerPerson, balances });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};