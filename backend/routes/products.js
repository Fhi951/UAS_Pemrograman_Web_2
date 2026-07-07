const express = require('express');
const router = express.Router();
const { getAll, getOne, create, update, remove } = require('../controllers/productController');
const authenticate = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const upload = require('../middleware/upload');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', authenticate, adminOnly, upload.single('image'), create);
router.put('/:id', authenticate, adminOnly, upload.single('image'), update);
router.delete('/:id', authenticate, adminOnly, remove);

module.exports = router;
