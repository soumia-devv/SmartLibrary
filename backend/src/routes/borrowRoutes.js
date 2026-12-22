
const express = require('express');
const router = express.Router();

const {
  borrowBook,
  getBorrows,
  returnBook,
} = require('../controllers/borrowController');

// Afficher tous les emprunts
router.get('/', getBorrows);

// Emprunter un livre
router.post('/', borrowBook);

// Retourner un livre
router.put('/:id/return', returnBook);

module.exports = router;
