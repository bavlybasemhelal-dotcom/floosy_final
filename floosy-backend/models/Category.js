const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    /** Reference to the user who created this category */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    /** Numeric color value used by the Flutter UI for this category */
    colorValue: {
      type: Number,
      default: 0
    },
    /** Material icon code point for the category icon */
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
    /** Display name of the category */
    name: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

/** Index on userId for fetching all categories belonging to a user */
categorySchema.index({ userId: 1 });

/** Compound index to ensure a user cannot have duplicate category names */
categorySchema.index({ userId: 1, name: 1 });

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;
