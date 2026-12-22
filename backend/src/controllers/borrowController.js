
const Borrow = require('../models/Borrow');
const Book = require('../models/Book');

// Enregistrer un emprunt
const borrowBook = async (req, res) => {
  try {
    const { bookId, studentName } = req.body;

    if (!bookId || !studentName) {
      return res.status(400).json({
        message: 'bookId et studentName sont obligatoires',
      });
    }

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        message: 'Livre introuvable',
      });
    }

    if (book.exemplairesDisponibles <= 0) {
      return res.status(400).json({
        message: 'Aucun exemplaire disponible',
      });
    }

    book.exemplairesDisponibles -= 1;
    await book.save();

    const borrow = new Borrow({
      book: bookId,
      studentName,
    });

    const savedBorrow = await borrow.save();

    res.status(201).json(savedBorrow);
  } catch (error) {
    res.status(500).json({
      message: 'Erreur lors de l’emprunt',
      error: error.message,
    });
  }
};

// Afficher tous les emprunts
const getBorrows = async (req, res) => {
  try {
    const borrows = await Borrow.find().populate('book');
    res.status(200).json(borrows);
  } catch (error) {
    res.status(500).json({
      message: 'Erreur serveur',
      error: error.message,
    });
  }
};

// Retourner un livre
const returnBook = async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id);

    if (!borrow) {
      return res.status(404).json({
        message: 'Emprunt introuvable',
      });
    }

    if (borrow.status === 'Retourne') {
      return res.status(400).json({
        message: 'Ce livre est déjà retourné',
      });
    }

    const book = await Book.findById(borrow.book);

    if (!book) {
      return res.status(404).json({
        message: 'Livre introuvable',
      });
    }

    book.exemplairesDisponibles += 1;
    await book.save();

    borrow.status = 'Retourne';
    borrow.dateRetour = new Date();

    const savedBorrow = await borrow.save();

    res.status(200).json(savedBorrow);
  } catch (error) {
    res.status(500).json({
      message: 'Erreur lors du retour',
      error: error.message,
    });
  }
};

module.exports = {
  borrowBook,
  getBorrows,
  returnBook,
};
