// serveur.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Exemple de route
app.get('/', (req, res) => {
  res.send('Serveur WaYaPlus fonctionne !');
});

// Connexion MongoDB
const mongoURI = process.env.MONGO_URI;
mongoose.connect(mongoURI)
  .then(() => console.log('🔹 Connecté à MongoDB !'))
  .catch(err => console.error('❌ Erreur MongoDB :', err));

// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});