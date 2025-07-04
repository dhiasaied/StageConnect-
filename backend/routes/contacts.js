const express = require('express');
const router = express.Router();
const ContactController = require('../controllers/ContactController');

// Create a new contact
router.post('/', ContactController.createContact);

// Get all contacts
router.get('/', ContactController.getAllContacts);

// Get a single contact by ID
router.get('/:id', ContactController.getContactById);

// Update a contact by ID
router.put('/:id', ContactController.updateContact);

// Delete a contact by ID
router.delete('/:id', ContactController.deleteContact);

module.exports = router; 