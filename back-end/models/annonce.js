const mongoose = require('mongoose');

const annonceSchema = new mongoose.Schema({
  titre: String,
  description: String,
  ville: String,
  type: String,
  prix: Number,
  image: {
    type: String,
    default: "image/pro.jpg"
  },
  date: {
    type: Date,
    default: Date.now
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }
});

module.exports = mongoose.model('Annonce', annonceSchema);
