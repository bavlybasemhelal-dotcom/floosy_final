const mongoose = require('mongoose');

const billSubscriptionSchema = new mongoose.Schema(
  {
    /** Reference to the user who owns this bill/subscription */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    /** Monetary amount of the bill or subscription */
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0, 'Amount cannot be negative']
    },
    /** Spending category (e.g. "filter_entertainment", "Shopping") */
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    /** Hex color string used by the Flutter UI for this entry */
    color: {
      type: String,
      default: ''
    },
    /** Due date or billing date of the bill/subscription */
    date: {
      type: Date,
      required: [true, 'Date is required']
    },
    /** Whether this entry is a recurring subscription or a one-time bill */
    isSubscription: {
      type: Boolean,
      default: false
    },
    /** Display name of the bill or subscription */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    /** Current payment status (e.g. "overdue", "paid", "upcoming") */
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: {
        values: ['overdue', 'paid', 'upcoming', 'pending'],
        message: 'Status must be one of: overdue, paid, upcoming, pending'
      },
      default: 'upcoming'
    },
    /** Number of days left before the last overdue notification was sent */
    lastNotificationDaysLeft: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

/** Index on userId for fetching all bills for a user */
billSubscriptionSchema.index({ userId: 1 });

/** Compound index for filtering by status within a user's bills */
billSubscriptionSchema.index({ userId: 1, status: 1 });

/** Index on date for chronological and due-date filtering */
billSubscriptionSchema.index({ date: 1 });

const BillSubscription = mongoose.model('BillSubscription', billSubscriptionSchema);

module.exports = BillSubscription;
