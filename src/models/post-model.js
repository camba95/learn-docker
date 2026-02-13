
/**
 * Module dependencies.
 */

const mongoose = require('mongoose');

/**
 * Instances
 */

const schema = new mongoose.Schema({
  body: {
    type: String,
    required: [true, 'Post body is required']
  },
  title: {
    type: String,
    required: [true, 'Post title is required']
  }
});
const Post = mongoose.model('Post', schema);

/**
 * Export model.
 */

module.exports = Post;
