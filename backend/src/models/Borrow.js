
const mongoose = require('mongoose');

const borrowSchema = new mongoose.Schema({
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true,
  },
  studentName: {
    type: String,
    required: true,
  },
  dateEmprunt: {
    type: Date,
    default: Date.now,
  },
  dateRetour: {
    type: Date,
    default: null,
  },
  status: {
    type: String,
    enum: ['En cours', 'Retourne'],
    default: 'En cours',
  },
});

module.exports = mongoose.model('Borrow', borrowSchema);
