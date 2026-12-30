import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    customerName: { type: String, required: true, trim: true, maxlength: 80 },
    customerEmail: { type: String, required: true, lowercase: true, trim: true },
    customerPhone: { type: String, required: true, trim: true, maxlength: 24 },
    service: { type: String, required: true, trim: true },
    measurements: {
      bust: { type: Number, min: 0 },
      waist: { type: Number, min: 0 },
      hip: { type: Number, min: 0 },
      length: { type: Number, min: 0 },
      notes: { type: String, maxlength: 1000 },
    },
    price: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'In Progress', 'Ready', 'Delivered', 'Cancelled'],
      default: 'Pending',
    },
    deliveryDate: { type: Date },
  },
  { timestamps: true },
)

export const Order = mongoose.model('Order', orderSchema)
