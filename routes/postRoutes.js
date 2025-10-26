const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { createPost, getAllPosts, getPostById, updatePost, deletePost } = require('../controllers/postController');

router.post('/', authenticate, createPost);
router.get('/allposts', getAllPosts);
router.get('/:id', getPostById);
router.put('/:id', authenticate, updatePost);
router.delete('/:id', authenticate, deletePost);

module.exports = router;
