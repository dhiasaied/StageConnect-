const db = require('../config/database');

exports.getAllSettings = (req, res) => {
  db.query('SELECT * FROM user_notification_settings', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getSettingById = (req, res) => {
  db.query('SELECT * FROM user_notification_settings WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(results[0]);
  });
};

exports.createSetting = (req, res) => {
  const { user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter } = req.body;
  db.query('INSERT INTO user_notification_settings (user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter) VALUES (?, ?, ?, ?, ?, ?)', [user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter });
  });
};

exports.updateSetting = (req, res) => {
  const { user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter } = req.body;
  db.query('UPDATE user_notification_settings SET user_id = ?, email_notifications = ?, push_notifications = ?, internship_alerts = ?, pfe_updates = ?, newsletter = ? WHERE id = ?', [user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: req.params.id, user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter });
  });
};

exports.deleteSetting = (req, res) => {
  db.query('DELETE FROM user_notification_settings WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(204).send();
  });
}; 