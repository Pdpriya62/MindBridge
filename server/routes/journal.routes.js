const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth.middleware');
const journalController = require('../controllers/journal.controller');

router.get('/', verifyToken, requireRole('patient'), journalController.getEntries);
router.post('/', verifyToken, requireRole('patient'), journalController.createEntry);
router.put('/:id', verifyToken, requireRole('patient'), journalController.updateEntry);
router.delete('/:id', verifyToken, requireRole('patient'), journalController.deleteEntry);

module.exports = router;