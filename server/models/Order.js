import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true, trim: true },
    itemTag: { type: String, trim: true },
    itemPrice: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 1 },
    paymentMethod: {
      type: String,
      enum: ['UPI', 'Card', 'Cash'],
      required: true,
    },
    total: { type: Number, required: true, min: 0 },
    currency: { type: String, default: '$', trim: true },
    status: {
      type: String,
      enum: ['placed', 'preparing', 'completed', 'cancelled'],
      default: 'placed',
    },
  },
  { timestamps: true },
)

export const Order = mongoose.models.Order || mongoose.model('Order', orderSchema)
