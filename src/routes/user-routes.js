/**
 * Module dependencies.
 */

const express = require('express');
const authController = require('../controllers/auth-controller');

/**
 * Instances.
 */

const router = express.Router();

/**
 * Routes.
 */

router.post('/signup', authController.signUp);
router.post('/login', authController.login);

/**
 * Export router.
 */

module.exports = router;
