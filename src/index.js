/**
 * Module dependencies.
 */

const { RedisStore } = require('connect-redis');
const config = require('../config/config');
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const postRouter = require('./routes/post-routes');
const redis = require('redis');
const session = require('express-session');
const userRouter = require('./routes/user-routes');

/**
 * Constants.
 */

const { database: databaseConfig, redis: redisConfig } = config;
const port = process.env.PORT || 3000;

/**
 * App.
 */

const app = async () => {
  const redisClient = redis.createClient({
    url: `redis://${redisConfig.host}:${redisConfig.port}`,
  });

  await redisClient.connect()
    .then(() => console.info('Redis connected'))
    .catch(e => console.error('Redis connection error:', e));

  const mongoURL = `mongodb://${databaseConfig.user}:${databaseConfig.password}@${databaseConfig.host}:${databaseConfig.port}/?authSource=admin`;
  const connectWithRetry = () => {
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
  const redisStore = new RedisStore({
    client: redisClient,
    prefix: 'learn-docker:',
  });

  app.enable('trust proxy');
  app.use(cors());
  app.use(
    session({
      cookie: {
        httpOnly: true,
        maxAge: 30000, // 30 seconds
        secure: false,
        resave: false,
        saveUninitialized: false,
      },
      resave: false,
      saveUninitialized: false,
      secret: redisConfig.sessionSecret || 'foobar',
      store: redisStore
    })
  );
  app.use(express.json());

  app.get('/api/v1', (_, res) => {
    res.send('<h1>Hello, Docker!!!</h1>');
  });

  app.use('/api/v1/posts', postRouter);
  app.use('/api/v1/users', userRouter);

  app.listen(port, () => console.info(`Server running on port: ${port}`));
};

app();
