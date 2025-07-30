
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  getAnnonces,
  getAnnonceById,
  createAnnonce,
  updateAnnonce,
  deleteAnnonce
} = require('../controller/annoncesController');

// Configurer le stockage des images
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });


// Toutes les routes CRUD
router.get('/', getAnnonces);              // GET /api/annonces
router.get('/:id', getAnnonceById);        // GET /api/annonces/:id
router.post('/', upload.single('image'), createAnnonce); // POST /api/annonces avec image
router.put('/:id', updateAnnonce);         // PUT /api/annonces/:id
router.delete('/:id', deleteAnnonce);      // DELETE /api/annonces/:id

module.exports = router;
