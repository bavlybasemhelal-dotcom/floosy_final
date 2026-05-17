const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    /** Reference to the user who recorded this expense */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    /** Monetary amount of the expense */
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0, 'Amount cannot be negative']
    },
    /** Spending category (e.g. "Shopping", "Food") */
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    /** Date when the expense occurred */
    date: {
      type: Date,
      required: [true, 'Date is required']
    },
    /** Optional note or description of the expense */
    description: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

/** Index on userId for fetching all expenses for a user */
expenseSchema.index({ userId: 1 });

/** Compound index for filtering expenses by category within a user */
expenseSchema.index({ userId: 1, category: 1 });

/** Index on date for chronological and range-based filtering */
expenseSchema.index({ date: 1 });

/** Compound index for fetching user expenses by date range */
expenseSchema.index({ userId: 1, date: -1 });

const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;
