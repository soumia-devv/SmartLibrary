
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./src/database');

const bookRoutes = require('./src/routes/bookRoutes');
const borrowRoutes = require('./src/routes/borrowRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Accueil API
app.get('/', (req, res) => {
  res.json({
    message: 'SmartLibrary API is running',
  });
});

// Routes des livres
app.use('/api/books', bookRoutes);

// Routes des emprunts
app.use('/api/borrows', borrowRoutes);

// Démarrage du serveur
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup error:', error.message);
  }
};

startServer();
