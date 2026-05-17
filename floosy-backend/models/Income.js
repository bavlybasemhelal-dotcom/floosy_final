const mongoose = require('mongoose');

const incomeSchema = new mongoose.Schema(
  {
    /** Reference to the user who recorded this income entry */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    /** Date when the income was received */
    date: {
      type: Date,
      required: [true, 'Date is required']
    },
    /** Description or source of the income (e.g. "Salary Addition") */
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    /** Amount of income received */
    income: {
      type: Number,
      required: [true, 'Income amount is required'],
      min: [0, 'Income cannot be negative']
    }
  },
  {
    timestamps: true
  }
);

/** Index on userId for fetching all income entries for a user */
incomeSchema.index({ userId: 1 });

/** Index on date for chronological and range-based filtering */
incomeSchema.index({ date: 1 });

/** Compound index for fetching user incomes by date range */
incomeSchema.index({ userId: 1, date: -1 });

const Income = mongoose.model('Income', incomeSchema);

module.exports = Income;
