/**
 * Module dependencies.
 */

const express = require('express');
const postController = require('../controllers/post-controller');

/**
 * Instances.
 */

const router = express.Router();

/**
 * Routes.
 */

router
  .route('/')
  .get(postController.getAllPosts)
  .post(postController.createPost);
router
  .route('/:id')
  .get(postController.getPost)
  .patch(postController.updatePost)
  .delete(postController.deletePost);

/**
 * Export router.
 */

module.exports = router;
