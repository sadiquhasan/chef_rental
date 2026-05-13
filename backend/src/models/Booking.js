/**
 * Booking Model
 * Represents chef booking requests from users
 */

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    chefId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Chef',
      required: true,
    },
    dishes: [
      {
        name: String,
        ingredients: [String],
        servings: Number,
        specialInstructions: String,
      },
    ],
    cookingInstructions: String,
    bookingType: {
      type: String,
      enum: ['instant', 'scheduled'],
      required: true,
    },
    bookingDate: {
      type: Date,
      required: true,
    },
    bookingTime: String,
    duration: {
      type: Number,
      required: true, // in hours
    },
    numberOfPeople: {
      type: Number,
      required: true,
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      latitude: Number,
      longitude: Number,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
    bookingStatus: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'cancelled', 'in-progress', 'completed'],
      default: 'pending',
    },
    liveLocation: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
      },
    },
    cancellationReason: String,
    cancellationTime: Date,
    specialRequests: String,
    kitchenNotes: String,
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    review: String,
    reviewImages: [String],
    startTime: Date,
    endTime: Date,
  },
  { timestamps: true }
);

// Indexes for common queries
bookingSchema.index({ userId: 1, createdAt: -1 });
bookingSchema.index({ chefId: 1, createdAt: -1 });
bookingSchema.index({ bookingStatus: 1 });
bookingSchema.index({ bookingDate: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
