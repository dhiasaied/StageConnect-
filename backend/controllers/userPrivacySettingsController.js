const db = require('../config/database');

exports.getAllPrivacySettings = (req, res) => {
  db.query('SELECT * FROM user_privacy_settings', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getPrivacySettingById = (req, res) => {
  db.query('SELECT * FROM user_privacy_settings WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(results[0]);
  });
};

exports.createPrivacySetting = (req, res) => {
  const { user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view } = req.body;
  db.query('INSERT INTO user_privacy_settings (user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view) VALUES (?, ?, ?, ?, ?, ?, ?)', [user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view });
  });
};

exports.updatePrivacySetting = (req, res) => {
  const { user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view } = req.body;
  db.query('UPDATE user_privacy_settings SET user_id = ?, profile_visibility = ?, show_email = ?, show_phone = ?, show_birth_date = ?, allow_messages = ?, allow_profile_view = ? WHERE id = ?', [user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: req.params.id, user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view });
  });
};

exports.deletePrivacySetting = (req, res) => {
  db.query('DELETE FROM user_privacy_settings WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(204).send();
  });
}; 