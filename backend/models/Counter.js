import mongoose from 'mongoose'

const counterSchema = new mongoose.Schema({
  name: { type: String, unique: true },
  value: { type: Number, default: 1000 },
})

export const Counter = mongoose.model('Counter', counterSchema)
