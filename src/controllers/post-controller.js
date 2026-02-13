/**
 * Module dependencies.
 */

const Post = require('../models/post-model');

/**
 * Exports `getAllPosts`.
 */

module.exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find();

    res.status(200).json({
      status: 'success',
      count: posts.length,
      data: { posts }
    });
  } catch (error) {
    console.error('Error fetching posts:', error);

    res.status(400).json({
      status: 'error',
    });
  }
};

/**
 * Exports `getPost`.
 */

module.exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    res.status(200).json({
      status: 'success',
      data: { post }
    });
  } catch (error) {
    console.error('Error fetching posts:', error);

    res.status(400).json({
      status: 'error',
    });
  }
};

/**
 * Exports `createPost`.
 */

module.exports.createPost = async (req, res) => {
  try {
    console.info(req.body)
    const post = await Post.create(req.body);

    res.status(200).json({
      status: 'success',
      data: { post }
    });
  } catch (error) {
    console.error('Error creating post:', error);

    res.status(400).json({
      status: 'error',
    });
  }
};

/**
 * Exports `updatePost`.
 */

module.exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      status: 'success',
      data: { post }
    });
  } catch (error) {
    console.error('Error updating post:', error);

    res.status(400).json({
      status: 'error',
    });
  }
};

/**
 * Exports `deletePost`.
 */

module.exports.deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({ status: 'success' });
  } catch (error) {
    console.error('Error deleting post:', error);

    res.status(400).json({
      status: 'error',
    });
  }
};
