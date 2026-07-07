const express = require('express');
const router = express.Router();
const { getAll, create, remove, getStats } = require('../controllers/messageController');
const authenticate = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

router.get('/stats', authenticate, adminOnly, getStats);
router.get('/', authenticate, adminOnly, getAll);
router.post('/', create); // Public - visitors can send messages
router.delete('/:id', authenticate, adminOnly, remove);

module.exports = router;
