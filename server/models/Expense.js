const mongoose = require('mongoose');

const expenseSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    userName: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: [true, 'Please add a text description']
    },
    amount: {
        type: Number,
        required: [true, 'Please add a positive number']
    },
    type: {
        type: String, // 'income' or 'expense'
        required: [true, 'Please specify type (income/expense)'],
        enum: ['income', 'expense']
    },
    category: {
        type: String,
        required: false
    },
    date: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Expense', expenseSchema);
