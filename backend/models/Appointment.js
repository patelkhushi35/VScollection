import mongoose from 'mongoose'

const appointmentSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    customerName: { type: String, required: true, trim: true, maxlength: 80 },
    customerEmail: { type: String, required: true, lowercase: true, trim: true },
    customerPhone: { type: String, required: true, trim: true, maxlength: 24 },
    service: { type: String, required: true, trim: true, maxlength: 100 },
    date: { type: Date, required: true },
    time: { type: String, required: true, trim: true },
    notes: { type: String, trim: true, maxlength: 1000 },
    status: { type: String, enum: ['Requested', 'Confirmed', 'Completed', 'Cancelled'], default: 'Requested' },
  },
  { timestamps: true },
)

export const Appointment = mongoose.model('Appointment', appointmentSchema)
