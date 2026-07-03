import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import { restaurantData } from './data/restaurantData.js'
import { ContactMessage } from './models/ContactMessage.js'
import { Order } from './models/Order.js'
import { Restaurant } from './models/Restaurant.js'

export const app = express()

app.use(cors())
app.use(express.json())

let mongoReady = false
const fallbackContactMessages = []
const fallbackOrders = []

function cleanText(value) {
  return String(value || '').trim()
}

function getPriceAmount(price) {
  return Number(String(price).replace(/[^0-9.]/g, '')) || 0
}

function getCurrency(price) {
  return String(price || '').replace(/[0-9.\s]/g, '') || '$'
}

function requireFields(payload, fields) {
  const missing = fields.filter((field) => !cleanText(payload[field]))
  if (missing.length) {
    const error = new Error(`Missing required fields: ${missing.join(', ')}`)
    error.statusCode = 400
    throw error
  }
}

function createFallbackRecord(payload) {
  return {
    _id: `fallback-${Date.now()}-${Math.round(Math.random() * 10000)}`,
    ...payload,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

function validatePaymentMethod(paymentMethod) {
  if (!['UPI', 'Card', 'Cash'].includes(paymentMethod)) {
    const error = new Error('Payment method must be UPI, Card, or Cash')
    error.statusCode = 400
    throw error
  }
}

export async function connectDatabase() {
  if (!process.env.MONGO_URI) {
    return false
  }

  if (mongoReady) {
    return true
  }

  await mongoose.connect(process.env.MONGO_URI)
  mongoReady = true

  await Restaurant.findOneAndUpdate({}, restaurantData, {
    new: true,
    upsert: true,
    setDefaultsOnInsert: true,
  })

  return true
}

app.get('/api/health', (_request, response) => {
  response.json({ ok: true, database: mongoReady ? 'connected' : 'fallback' })
})

app.get('/api/restaurant', async (_request, response, next) => {
  try {
    const connected = await connectDatabase()
    if (!connected) {
      response.json({ ...restaurantData, source: 'fallback' })
      return
    }

    const data = await Restaurant.findOne().lean()
    response.json({ ...(data || restaurantData), source: 'mongodb' })
  } catch (error) {
    next(error)
  }
})

app.post('/api/contact-messages', async (request, response, next) => {
  try {
    requireFields(request.body, ['name', 'contact', 'message'])

    const payload = {
      name: cleanText(request.body.name),
      contact: cleanText(request.body.contact),
      message: cleanText(request.body.message),
      status: 'new',
    }

    const connected = await connectDatabase()
    const message = connected
      ? await ContactMessage.create(payload)
      : createFallbackRecord(payload)

    if (!connected) {
      fallbackContactMessages.unshift(message)
    }

    response.status(201).json({
      message: 'Contact message received',
      data: message,
      source: connected ? 'mongodb' : 'fallback',
    })
  } catch (error) {
    next(error)
  }
})

app.get('/api/contact-messages', async (_request, response, next) => {
  try {
    const connected = await connectDatabase()
    const messages = connected
      ? await ContactMessage.find().sort({ createdAt: -1 }).lean()
      : fallbackContactMessages

    response.json({
      data: messages,
      source: connected ? 'mongodb' : 'fallback',
    })
  } catch (error) {
    next(error)
  }
})

app.post('/api/orders', async (request, response, next) => {
  try {
    requireFields(request.body, ['itemName', 'itemPrice', 'paymentMethod'])

    const quantity = Number(request.body.quantity)
    if (!Number.isInteger(quantity) || quantity < 1) {
      const error = new Error('Quantity must be a positive whole number')
      error.statusCode = 400
      throw error
    }

    const paymentMethod = cleanText(request.body.paymentMethod)
    validatePaymentMethod(paymentMethod)

    const itemPrice = cleanText(request.body.itemPrice)
    const payload = {
      itemName: cleanText(request.body.itemName),
      itemTag: cleanText(request.body.itemTag),
      itemPrice,
      quantity,
      paymentMethod,
      total: getPriceAmount(itemPrice) * quantity,
      currency: getCurrency(itemPrice),
      status: 'placed',
    }

    const connected = await connectDatabase()
    const order = connected ? await Order.create(payload) : createFallbackRecord(payload)

    if (!connected) {
      fallbackOrders.unshift(order)
    }

    response.status(201).json({
      message: 'Order placed',
      data: order,
      source: connected ? 'mongodb' : 'fallback',
    })
  } catch (error) {
    next(error)
  }
})

app.get('/api/orders', async (_request, response, next) => {
  try {
    const connected = await connectDatabase()
    const orders = connected
      ? await Order.find().sort({ createdAt: -1 }).lean()
      : fallbackOrders

    response.json({
      data: orders,
      source: connected ? 'mongodb' : 'fallback',
    })
  } catch (error) {
    next(error)
  }
})

app.use((error, _request, response, _next) => {
  response.status(error.statusCode || 500).json({
    message: error.statusCode ? error.message : 'Server error',
    detail: process.env.NODE_ENV === 'production' ? undefined : error.message,
  })
})
