const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: true,
  },
  auteur: {
    type: String,
    required: true,
  },
  categorie: {
    type: String,
    required: true,
  },
  totalExemplaires: {
    type: Number,
    required: true,
    min: 0,
  },
  exemplairesDisponibles: {
    type: Number,
    required: true,
    min: 0,
  },
  description: {
    type: String,
    default: '',
  },
});

module.exports = mongoose.model('Book', bookSchema);