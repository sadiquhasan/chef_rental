/**
 * Payment Model
 * Tracks all payment transactions
 */

const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
    },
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
    amount: {
      type: Number,
      required: true,
    },
    amountDetails: {
      base: Number,
      platformFee: {
        type: Number,
        default: 0,
      },
      taxes: {
        type: Number,
        default: 0,
      },
      discount: {
        type: Number,
        default: 0,
      },
      couponCode: String,
    },
    paymentMethod: {
      type: String,
      enum: ['razorpay', 'stripe', 'wallet', 'upi'],
      required: true,
    },
    transactionId: String,
    paymentGatewayResponse: mongoose.Schema.Types.Mixed,
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'cancelled'],
      default: 'pending',
    },
    refundStatus: {
      type: String,
      enum: ['not-applicable', 'initiated', 'completed', 'failed'],
      default: 'not-applicable',
    },
    refundAmount: {
      type: Number,
      default: 0,
    },
    refundTransactionId: String,
    refundReason: String,
    receipt: String,
    invoiceNumber: String,
  },
  { timestamps: true }
);

// Indexes
paymentSchema.index({ bookingId: 1 });
paymentSchema.index({ userId: 1 });
paymentSchema.index({ paymentStatus: 1 });
paymentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Payment', paymentSchema);
