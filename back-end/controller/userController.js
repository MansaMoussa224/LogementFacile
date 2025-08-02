// Authentification utilisateur
exports.loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Nom d\'utilisateur et mot de passe requis.' });
    }
    // Recherche par username OU email
    const user = await User.findOne({ $or: [ { username }, { email: username } ] });
    if (!user) {
      return res.status(401).json({ message: 'Utilisateur non trouvé.' });
    }
    // Vérification du mot de passe (en clair, à adapter si hashé)
    if (user.password !== password) {
      return res.status(401).json({ message: 'Mot de passe incorrect.' });
    }
    // On ne retourne pas le mot de passe
    const { password: _, ...userData } = user.toObject();
    res.json(userData);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};
const User = require('../models/user');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { username, email } = req.body;
    if (!username || !email) {
      return res.status(400).json({ message: 'Username et email requis.' });
    }
    const exists = await User.findOne({ $or: [ { username }, { email } ] });
    if (exists) {
      return res.status(400).json({ message: 'Nom d\'utilisateur ou email déjà utilisé.' });
    }
    const user = new User(req.body);
    const saved = await user.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
