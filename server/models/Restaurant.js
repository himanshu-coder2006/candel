import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false },
)

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: String, required: true },
    tag: { type: String, required: true },
  },
  { _id: false },
)

const restaurantSchema = new mongoose.Schema(
  {
    hero: {
      eyebrow: { type: String, required: true },
      title: { type: String, required: true },
      description: { type: String, required: true },
    },
    categories: [categorySchema],
    features: [{ type: String, required: true }],
    menu: [menuItemSchema],
  },
  { timestamps: true },
)

export const Restaurant =
  mongoose.models.Restaurant || mongoose.model('Restaurant', restaurantSchema)
