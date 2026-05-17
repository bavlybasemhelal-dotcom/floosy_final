const mongoose = require('mongoose');

const allowanceTransactionSchema = new mongoose.Schema(
  {
    /** Reference to the user who owns this allowance transaction */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    /** Description of the allowance transaction (e.g. "Extra Income Addition") */
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    /** Amount of the allowance transaction (can be positive or negative) */
    amount: {
      type: Number,
      required: [true, 'Amount is required']
    }
  },
  {
    timestamps: true
  }
);

/** Index on userId for fetching all allowance transactions for a user */
allowanceTransactionSchema.index({ userId: 1 });

/** Compound index for fetching user transactions in chronological order */
allowanceTransactionSchema.index({ userId: 1, createdAt: -1 });

const AllowanceTransaction = mongoose.model('AllowanceTransaction', allowanceTransactionSchema);

module.exports = AllowanceTransaction;
