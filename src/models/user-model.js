
/**
 * Module dependencies.
 */

const mongoose = require('mongoose');

/**
 * Instances
 */

const schema = new mongoose.Schema({
  password: {
    type: String,
    required: [true, 'User password is required'],
    unique: true
  },
  username: {
    type: String,
    required: [true, 'User username is required']
  }
});
const User = mongoose.model('User', schema);

/**
 * Export model.
 */

module.exports = User;
