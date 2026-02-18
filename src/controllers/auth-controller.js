/**
 * Module dependencies.
 */

const User = require('../models/user-model');
const bcrypt = require('bcryptjs');

/**
 * Exports `login`.
 */

module.exports.login = async (req, res) => {
  const { password, username } = req.body;

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({
        status: 'error',
        message: 'Incorrect username or password'
      });
    }

    const isCorrect = await bcrypt.compare(password, user.password);

    if (!isCorrect) {
      return res.status(400).json({
        status: 'error',
        message: 'Incorrect username or password'
      });
    }

    req.session.user = user;
    res.status(200).json({
      status: 'success'
    });
  } catch (error) {
    console.error('Error logging in user:', error);

    res.status(400).json({
      status: 'error',
    });
  }
};

/**
 * Exports `signUp`.
 */

module.exports.signUp = async (req, res) => {
  const { password, username } = req.body;
  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    const user = await User.create({ username, password: hashedPassword });

    req.session.user = user;
    res.status(201).json({
      status: 'success',
      data: { user }
    });
  } catch (error) {
    console.error('Error creating user:', error);

    res.status(400).json({
      status: 'error',
    });
  }
};
