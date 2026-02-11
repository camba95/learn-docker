/**
 * Module dependencies.
 */

const { database: databaseConfig } = require('./config/config');
const express = require('express');
const mongoose = require('mongoose');

/**
 * Constants.
 */

const port = process.env.PORT || 3000;

/**
 * Database.
 */

const mongoURL =`mongodb://${databaseConfig.user}:${databaseConfig.password}@${databaseConfig.host}:${databaseConfig.port}/?authSource=admin`;
const connectWithRetry = () =>{
  mongoose
    .connect(mongoURL)
    .then(() => console.info('Database connected'))
    .catch((e) => {
      console.error('Database connection error:', e);
      setTimeout(connectWithRetry, 5000);
    });
};

connectWithRetry();

/**
 * Server.
 */

const app = express();

app.get('/', (_, res) => {
  res.send('<h1>Hello, Docker!!!</h1>');
});

app.listen(port, () => console.info(`Server running on port: ${port}`));

