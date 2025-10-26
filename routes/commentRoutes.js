const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { createComment, getCommentsByPost, getCommentById, updateComment, deleteComment } = require('../controllers/commentController');

router.post('/', authenticate, createComment);
router.get('/', getCommentsByPost);
router.get('/:id', getCommentById);
router.put('/:id', authenticate, updateComment);
router.delete('/:id', authenticate, deleteComment);

module.exports = router;
