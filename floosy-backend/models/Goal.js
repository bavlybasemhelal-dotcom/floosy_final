const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema(
  {
    /** Reference to the user who created this goal */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    /** Category grouping for the goal (e.g. "General", "Savings") */
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    /** Hex color string(s) used by the Flutter UI for this goal card */
    color: {
      type: String,
      default: ''
    },
    /** Optional detailed description or note for the goal */
    description: {
      type: String,
      default: ''
    },
    /** Display title of the savings goal */
    goalTitle: {
      type: String,
      required: [true, 'Goal title is required'],
      trim: true
    },
    /** Material icon code point for the goal icon */
    icon: {
      type: Number,
      default: 0
    },
    /** Current amount saved toward this goal */
    currentAmount: {
      type: Number,
      default: 0,
      min: [0, 'Current amount cannot be negative']
    },
    /** Target amount to reach for goal completion */
    targetAmount: {
      type: Number,
      required: [true, 'Target amount is required'],
      min: [0, 'Target amount cannot be negative']
    },
    /** Deadline date by which the goal should be achieved */
    targetDate: {
      type: Date,
      required: [true, 'Target date is required']
    },
    /** Timestamp of the last notification sent for this goal */
    lastNotificationDate: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

/** Index on userId for fetching all goals belonging to a user */
goalSchema.index({ userId: 1 });

/** Compound index for filtering goals by category within a user */
goalSchema.index({ userId: 1, category: 1 });

/** Index on targetDate for deadline-based queries */
goalSchema.index({ targetDate: 1 });

const Goal = mongoose.model('Goal', goalSchema);

module.exports = Goal;
