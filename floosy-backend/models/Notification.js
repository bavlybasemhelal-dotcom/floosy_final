const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    /** Reference to the user who owns this notification */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    /** Numeric color value used by the Flutter UI to render the notification icon */
    colorValue: {
      type: Number,
      default: 0
    },
    /** Body text / description of the notification */
    description: {
      type: String,
      required: [true, 'Notification description is required'],
      trim: true
    },
    /** Material icon code point for rendering in the Flutter app */
    iconCode: {
      type: Number,
      default: 0
    },
    /** Icon font family (e.g. "MaterialIcons") */
    iconFamily: {
      type: String,
      default: 'MaterialIcons'
    },
    /** Optional icon package name (null when using built-in icons) */
    iconPackage: {
      type: String,
      default: null
    },
    /** Whether the user has read this notification */
    isRead: {
      type: Boolean,
      default: false
    },
    /** Human-readable relative time string (e.g. "Just now", "2 hours ago") */
    time: {
      type: String,
      default: ''
    },
    /** Exact timestamp when the notification was generated */
    timestamp: {
      type: Date,
      default: Date.now
    },
    /** Short title of the notification */
    title: {
      type: String,
      required: [true, 'Notification title is required'],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

/** Index on userId for fetching all notifications for a user */
notificationSchema.index({ userId: 1 });

/** Compound index for filtering user notifications by read status */
notificationSchema.index({ userId: 1, isRead: 1 });

/** Index on timestamp for chronological sorting */
notificationSchema.index({ timestamp: -1 });

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;
