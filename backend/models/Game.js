const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
  name: { type: String, required: true },
  winRatio: { type: Number, default: 0.5 }
});

module.exports = mongoose.model('Game', GameSchema);
