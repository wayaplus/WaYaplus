// serveur.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());

// Route test
app.get('/', (req, res) => {
  res.send('Serveur WaYaPlus fonctionne !');
});

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🔹 Connecté à MongoDB !'))
  .catch(err => console.error('❌ Erreur MongoDB :', err));

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => console.log(`🚀 Serveur démarré sur le port ${PORT}`));