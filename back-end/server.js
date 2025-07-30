require('dotenv').config(); // Charger les variables d'environnement

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
app.use(cors());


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
