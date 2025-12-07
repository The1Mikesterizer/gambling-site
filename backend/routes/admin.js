const express = require('express');
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/set-win-ratio', authMiddleware, adminController.setWinRatio);

module.exports = router;
