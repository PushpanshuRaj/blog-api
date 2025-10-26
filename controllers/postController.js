const Post = require('../models/Post');
const Comment = require('../models/Comment');

exports.createPost = async (req, res, next) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) {
      return res.status(400).json({ error: 'title and body required' });
    }

    const post = await Post.create({ title, body, author: req.user._id });
    res.status(201).json({ post });
  } 
  catch (err) { next(err); }
};

exports.getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
                            .populate('author', 'username email')
                            .populate({ path: 'comments', populate: { path: 'user', select: 'username' } })
                            .sort({ createdAt: -1 });
    res.json({ posts });
  } 
  catch (err) { next(err); }
};

exports.getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
                           .populate('author', 'username email')
                           .populate({ path: 'comments', populate: { path: 'user', select: 'username' } });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json({ post });
  } 
  catch (err) { next(err); }
};

exports.updatePost = async (req, res, next) => {
  try {
    const { title, body } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    if (title) post.title = title;
    if (body) post.body = body;

    const updated = await post.save();
    res.json({ post: updated });
  } 
  catch (err) { next(err); }
};

exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Comment.deleteMany({ post: post._id });
    await post.remove();
    res.status(204).send();
  } 
  catch (err) { next(err); }
};
