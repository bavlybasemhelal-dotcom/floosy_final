const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    /** Full display name of the user */
    name: {
      type: String,
      required: [true, 'User name is required'],
      trim: true
    },
    /** User's email address, used for authentication */
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    /** Hashed password for authentication */
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters']
    },
    /** User's geographic location (optional) */
    location: {
      type: String,
      default: ''
    },
    /** User's phone number (optional) */
    phone: {
      type: String,
      default: ''
    },
    /** URL to the user's profile picture (stored externally) */
    profilePicture: {
      type: String,
      default: ''
    },
    /** Firebase-style UID kept for migration compatibility */
    uid: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

/** Index on uid for backward-compatible queries */
userSchema.index({ uid: 1 });

const User = mongoose.model('User', userSchema);

module.exports = User;
