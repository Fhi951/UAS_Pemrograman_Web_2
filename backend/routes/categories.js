const express = require('express');
const router = express.Router();
const { getAll, getOne, create, update, remove } = require('../controllers/categoryController');
const authenticate = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', authenticate, adminOnly, create);
router.put('/:id', authenticate, adminOnly, update);
router.delete('/:id', authenticate, adminOnly, remove);

module.exports = router;
