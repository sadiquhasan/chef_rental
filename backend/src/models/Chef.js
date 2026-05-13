/**
 * Chef Model
 * Represents professional chefs who provide cooking services
 */

const mongoose = require('mongoose');

const chefSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide email'],
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Please provide phone number'],
    },
    password: {
      type: String,
      required: [true, 'Please provide password'],
      select: false,
    },
    profileImage: String,
    bio: String,
    cuisines: [String],
    experience: {
      type: Number,
      required: true,
    },
    pricing: {
      hourlyRate: {
        type: Number,
        required: true,
      },
      minimumBooking: {
        type: Number,
        default: 2, // Minimum 2 hours
      },
    },
    ratings: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    availability: {
      monday: { isAvailable: Boolean, startTime: String, endTime: String },
      tuesday: { isAvailable: Boolean, startTime: String, endTime: String },
      wednesday: { isAvailable: Boolean, startTime: String, endTime: String },
      thursday: { isAvailable: Boolean, startTime: String, endTime: String },
      friday: { isAvailable: Boolean, startTime: String, endTime: String },
      saturday: { isAvailable: Boolean, startTime: String, endTime: String },
      sunday: { isAvailable: Boolean, startTime: String, endTime: String },
    },
    serviceAreas: [
      {
        city: String,
        radius: Number, // in km
      },
    ],
    documents: [
      {
        type: String, // Certificate, ID Proof, etc.
        url: String,
        verificationStatus: {
          type: String,
          enum: ['pending', 'verified', 'rejected'],
          default: 'pending',
        },
      },
    ],
    currentLocation: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: [0, 0],
      },
    },
    earnings: {
      total: {
        type: Number,
        default: 0,
      },
      monthly: {
        type: Number,
        default: 0,
      },
      pending: {
        type: Number,
        default: 0,
      },
      withdrawn: {
        type: Number,
        default: 0,
      },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    bankDetails: {
      accountName: String,
      accountNumber: String,
      ifscCode: String,
      bankName: String,
    },
    totalBookings: {
      type: Number,
      default: 0,
    },
    completedBookings: {
      type: Number,
      default: 0,
    },
    cancelledBookings: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Geospatial index for location-based queries
chefSchema.index({ currentLocation: '2dsphere' });
chefSchema.index({ email: 1 });
chefSchema.index({ phone: 1 });

module.exports = mongoose.model('Chef', chefSchema);
