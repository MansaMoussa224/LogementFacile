const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  email: { type: String, unique: true },
  role: { type: String, default: 'utilisateur' }
});

module.exports = mongoose.model('User', userSchema);
