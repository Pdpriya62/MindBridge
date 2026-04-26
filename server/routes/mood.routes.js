const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth.middleware');
const moodController = require('../controllers/mood.controller');

router.get('/', verifyToken, requireRole('patient'), moodController.getMoods);
router.post('/', verifyToken, requireRole('patient'), moodController.createMood);
router.get('/trends', verifyToken, requireRole('patient'), moodController.getMoodTrends);
router.get('/tags', verifyToken, requireRole('patient'), moodController.getTags);
router.post('/tags', verifyToken, requireRole('patient'), moodController.createTag);

module.exports = router;