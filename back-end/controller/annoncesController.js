const Annonce = require('../models/annonce');

// GET toutes les annonces
exports.getAnnonces = async (req, res) => {
  try {
    const annonces = await Annonce.find();
    res.json(annonces);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET une seule annonce
exports.getAnnonceById = async (req, res) => {
  try {
    const annonce = await Annonce.findById(req.params.id);
    if (!annonce) return res.status(404).json({ message: 'Annonce non trouvée' });
    res.json(annonce);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST une nouvelle annonce avec gestion d'image
exports.createAnnonce = async (req, res) => {
  try {
    let data = req.body;
    // Si une image a été uploadée, on stocke le chemin relatif
    if (req.file) {
      data.image = req.file.path;
    }
    const nouvelleAnnonce = new Annonce(data);
    const saved = await nouvelleAnnonce.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT mise à jour d'une annonce
exports.updateAnnonce = async (req, res) => {
  try {
    const updated = await Annonce.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE une annonce
exports.deleteAnnonce = async (req, res) => {
  try {
    await Annonce.findByIdAndDelete(req.params.id);
    res.json({ message: 'Annonce supprimée' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
