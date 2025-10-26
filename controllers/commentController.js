const Comment = require('../models/Comment');
const Post = require('../models/Post');

exports.createComment = async (req, res, next) => {
  try {
    const { post: postId, body } = req.body;
    if (!postId || !body) {
      return res.status(400).json({ error: 'post and body required' });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = await Comment.create({ post: postId, user: req.user._id, body });
    post.comments.push(comment._id);
    await post.save();
    const populated = await Comment.findById(comment._id).populate('user', 'username');
    res.status(201).json({ comment: populated });
  } 
  catch (err) { next(err); }
};

exports.getCommentsByPost = async (req, res, next) => {
  try {
    const postId = req.query.post_id || req.params.postId;
    if (!postId) return res.status(400).json({ error: 'post_id required' });
    const comments = await Comment.find({ post: postId }).populate('user', 'username').sort({ createdAt: -1 });
    res.json({ comments });
  }
   catch (err) { next(err); }
};

exports.getCommentById = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id).populate('user', 'username');
    if (!comment) return res.status(404).json({ error: 'Comment not found' });
    res.json({ comment });
  } 
  catch (err) { next(err); }
};

exports.updateComment = async (req, res, next) => {
  try {
    const { body } = req.body;
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    if (!body) {
      return res.status(400).json({ error: 'body required' });
    }

    comment.body = body;
    const updated = await comment.save();
    res.json({ comment: updated });
  } 
  catch (err) { next(err); }
};

exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Post.findByIdAndUpdate(comment.post, { $pull: { comments: comment._id } });
    await comment.remove();
    res.status(204).send();
  } 
  catch (err) { next(err); }
};
