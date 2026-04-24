const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  // EXTENDING THE PROJECT: Adding a new field 'price'
  price: {
    type: Number,
    required: true,
    min: 0, 
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  },
  brand: {
    type: String,
    required: true

  },
  weight: {
    type: Number,
    required: true,
    min: 0,


  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Item', itemSchema);
