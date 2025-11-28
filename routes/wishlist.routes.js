const express = require('express');
const WishlistItem = require('../models/WishlistItem');

const router = express.Router();

// Create a new wishlist item
router.post('/', async (req, res) => {
  try {
    const wishlistItem = new WishlistItem(req.body);
    const savedItem = await wishlistItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all wishlist items
router.get('/', async (req, res) => {
  try {
    const items = await WishlistItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a single wishlist item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await WishlistItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a wishlist item
router.put('/:id', async (req, res) => {
  try {
    const item = await WishlistItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Mark item as taken/untaken
router.patch('/:id/taken', async (req, res) => {
  try {
    const { taken, takenBy } = req.body;
    const item = await WishlistItem.findByIdAndUpdate(
      req.params.id,
      { taken, takenBy: taken ? takenBy : undefined },
      { new: true }
    );
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a wishlist item
router.delete('/:id', async (req, res) => {
  try {
    const item = await WishlistItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;