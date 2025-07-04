const { pool } = require('../config/database');

// Placeholder ContactController with CRUD methods

exports.createContact = async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !phone || !subject || !message) {
    return res.status(400).json({ success: false, message: 'Tous les champs sont obligatoires.' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, subject, message]
    );
    res.status(201).json({ success: true, message: 'Contact enregistré avec succès.' });
  } catch (error) {
    console.error('Erreur lors de l\'enregistrement du contact:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de l\'enregistrement du contact.' });
  }
};

exports.getAllContacts = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.status(200).json({ success: true, contacts: rows });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la récupération des contacts' });
  }
};

exports.getContactById = (req, res) => {
  // TODO: Implement get contact by ID logic
  res.status(200).json({ message: `Contact with ID ${req.params.id} (placeholder)` });
};

exports.updateContact = (req, res) => {
  // TODO: Implement update contact logic
  res.status(200).json({ message: `Contact with ID ${req.params.id} updated (placeholder)` });
};

exports.deleteContact = (req, res) => {
  // TODO: Implement delete contact logic
  res.status(200).json({ message: `Contact with ID ${req.params.id} deleted (placeholder)` });
}; 