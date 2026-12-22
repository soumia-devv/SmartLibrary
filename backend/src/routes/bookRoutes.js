
const express = require('express');
const router = express.Router();

const {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');

// GET: afficher tous les livres
router.get('/', getBooks);

// POST: ajouter un livre
router.post('/', addBook);

// PUT: modifier un livre
router.put('/:id', updateBook);

// DELETE: supprimer un livre
router.delete('/:id', deleteBook);

module.exports = router;
