/**
 * Module dependencies.
 */

const { middleware } = require('../middlewares/auth-middleware');
const postController = require('../controllers/post-controller');
const express = require('express');

/**
 * Instances.
 */

const router = express.Router();

/**
 * Routes.
 */

router
  .route('/')
  .get(middleware, postController.getAllPosts)
  .post(middleware, postController.createPost);
router
  .route('/:id')
  .get(middleware, postController.getPost)
  .patch(middleware, postController.updatePost)
  .delete(middleware, postController.deletePost);

/**
 * Export router.
 */

module.exports = router;
