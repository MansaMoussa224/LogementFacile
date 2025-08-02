
require('dotenv').config(); // Charger les variables d'environnement

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
app.use(cors());

// Import ContactMessage une seule fois
const ContactMessage = require('./models/contactMessage');


// Vérification de la variable MONGO_URI
const MONGO_URI = process.env.MONGO_URI;

// Connexion à MongoDB
mongoose.connect(MONGO_URI)
.then(() => {
  console.log("✅ Connexion à MongoDB réussie !");
})
.catch((err) => {
  console.error("❌ Erreur de connexion à MongoDB :", err);
});

// Middleware JSON
app.use(express.json());


// Pour servir les images uploadées
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));



// Routes custom ContactMessage (après app init)
// Suppression d'un message de contact (admin)
app.delete('/api/contact-messages/:id', async (req, res) => {
  try {
    await ContactMessage.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message supprimé.' });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
});
// Route pour récupérer tous les messages de contact (admin)
app.get('/api/contact-messages', async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ date: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des messages." });
  }
});
// Route de contact (formulaire)
app.post('/contact', async (req, res) => {
  const { nom, email, message } = req.body;
  if (!nom || !email || !message) {
    return res.status(400).send('Tous les champs sont obligatoires.');
  }
  try {
    const msg = new ContactMessage({ nom, email, message });
    await msg.save();
    res.send('Votre message a bien été reçu. Merci !');
  } catch (err) {
    res.status(500).send("Erreur lors de l'enregistrement du message.");
  }
});

// Importation des routes annonces, users et messages
const annonceRoutes = require('./routes/annonceRoute');
const userRoutes = require('./routes/userRoute');
const messageRoutes = require('./routes/messageRoute');
app.use('/api/annonces', annonceRoutes);
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);

// Route de test
app.get('/', (req, res) => {
  res.send('✅ API de Mansaloge opérationnelle !');
});

// Démarrage du serveur
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
});
